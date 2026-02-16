import { Box, FormControl, IconButton, InputLabel, MenuItem, Select, Tooltip, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { productAPI, categoryAPI, IMAGE_BASE_URL } from "../api/api";
import ProductDialog from "../components/ProductDialog";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PageHeader from "../components/PageHeader";
import StatusChip from "../components/StatusChip";
import { toast } from 'react-hot-toast';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await productAPI.getAll();
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await categoryAPI.getAll();
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter((p: any) => p.category === selectedCategory);

  const handleAdd = () => {
    setSelectedProduct(null);
    setOpen(true);
  };

  const handleEdit = (product: any) => {
    setSelectedProduct(product);
    setOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await productAPI.delete(id);
        fetchProducts();
      } catch (error) {
        console.error("Error deleting product:", error);
        toast.error("Failed to delete product");
      }
    }
  };

  const handleSave = async (formData: any) => {
    try {
      if (selectedProduct) {
        await productAPI.update((selectedProduct as any).id, formData);
      } else {
        await productAPI.create(formData);
      }
      setOpen(false);
      fetchProducts();
      toast.success(selectedProduct ? "Product updated successfully" : "Product created successfully");
    } catch (error) {
      console.error("Error saving product:", error);
      toast.error("Failed to save product");
    }
  };

  const columns: GridColDef[] = [
    {
      field: "imageUrl",
      headerName: "Product",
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
          alt="product"
        />
      ),
    },
    {
      field: "name",
      headerName: "Name",
      flex: 1.5,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight={600}>
          {params.value}
        </Typography>
      )
    },
    { field: "category", headerName: "Category", flex: 1 },
    {
      field: "price",
      headerName: "Price",
      width: 120,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight={700} color="primary.main">
          ₹{params.value}
        </Typography>
      )
    },
    { field: "stock", headerName: "Stock", width: 100 },
    {
      field: "isFeatured",
      headerName: "Featured",
      width: 120,
      renderCell: (params) => (
        <StatusChip isActive={params.value} label={params.value ? "Featured" : "No"} color={params.value ? "secondary" : "default"} />
      ),
    },
    {
      field: "isActive",
      headerName: "Status",
      width: 120,
      renderCell: (params) => <StatusChip isActive={params.value} />,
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
        title="Product Management"
        buttonLabel="Add Product"
        onButtonClick={handleAdd}
      />

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
        <FormControl sx={{ minWidth: 200 }} size="small">
          <InputLabel>Filter by Category</InputLabel>
          <Select
            value={selectedCategory}
            label="Filter by Category"
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <MenuItem value="All">All Categories</MenuItem>
            {categories.map((cat: any) => (
              <MenuItem key={cat.id} value={cat.name}>
                {cat.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <DataGrid
        rows={filteredProducts}
        columns={columns}
        autoHeight
        loading={loading}
        disableRowSelectionOnClick
        sx={{
          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
          "& .MuiDataGrid-cell:focus": { outline: "none" }
        }}
      />

      <ProductDialog
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={handleSave}
        rowData={selectedProduct}
        categories={categories}
      />
    </Box>
  );
};

export default Products;
