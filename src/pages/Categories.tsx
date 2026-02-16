import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { categoryAPI, IMAGE_BASE_URL } from "../api/api";
import CategoryDialog from "../components/CategoryDialog";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PageHeader from "../components/PageHeader";
import StatusChip from "../components/StatusChip";
import { toast } from 'react-hot-toast';

export interface Category {
  id: number;
  name: string;
  description?: string;
  icon?: string;
  imageUrl: string;
  isActive: boolean;
  createdAt: string;
}

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await categoryAPI.getAll();
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
      toast.error("Failed to fetch categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAdd = () => {
    setSelectedCategory(null);
    setOpen(true);
  };

  const handleEdit = (category: any) => {
    setSelectedCategory(category);
    setOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await categoryAPI.delete(id);
        fetchCategories();
      } catch (error) {
        console.error("Error deleting category:", error);
        toast.error("Failed to delete category");
      }
    }
  };

  const handleSave = async (formData: any) => {
    try {
      if (selectedCategory) {
        await categoryAPI.update((selectedCategory as any).id, formData);
      } else {
        await categoryAPI.create(formData);
      }
      setOpen(false);
      fetchCategories();
      toast.success(selectedCategory ? "Category updated successfully" : "Category created successfully");
    } catch (error) {
      console.error("Error saving category:", error);
      toast.error("Failed to save category");
    }
  };

  const columns: GridColDef[] = [
    {
      field: "imageUrl",
      headerName: "Image",
      width: 100,
      renderCell: (params) => (
        <Box
          component="img"
          sx={{ height: 40, width: 40, borderRadius: "8px", objectFit: "cover", mt: 0.5, border: "1px solid #f1f5f9" }}
          src={
            params.value?.startsWith("http")
              ? params.value
              : `${IMAGE_BASE_URL}${params.value}`
          }
          alt="category"
        />
      ),
    },
    {
      field: "name",
      headerName: "Category Name",
      flex: 1,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight={600}>
          {params.row.icon} {params.value}
        </Typography>
      )
    },
    {
      field: "isActive",
      headerName: "Status",
      width: 120,
      renderCell: (params) => <StatusChip isActive={params.value} />,
    },
    {
      field: "createdAt",
      headerName: "Created At",
      width: 180,
      valueFormatter: (value: any) => {
        if (!value) return "N/A";
        const date = new Date(value);
        return isNaN(date.getTime()) ? "N/A" : date.toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        });
      },
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <Box>
          <Tooltip title="Edit">
            <IconButton onClick={() => handleEdit(params.row)} color="primary" size="small">
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton onClick={() => handleDelete(params.row.id)} color="error" size="small">
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

  return (
    <Box>
      <PageHeader
        title="Category Management"
        buttonLabel="Add Category"
        onButtonClick={handleAdd}
      />

      <DataGrid
        rows={categories}
        columns={columns}
        autoHeight
        loading={loading}
        disableRowSelectionOnClick
        sx={{
          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
          "& .MuiDataGrid-cell:focus": { outline: "none" }
        }}
      />

      <CategoryDialog
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={handleSave}
        rowData={selectedCategory}
      />
    </Box>
  );
};

export default Categories;
