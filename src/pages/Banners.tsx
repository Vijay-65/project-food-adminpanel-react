import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { bannerAPI, IMAGE_BASE_URL } from "../api/api";
import BannerDialog from "../components/BannerDialog";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import PageHeader from "../components/PageHeader";
import StatusChip from "../components/StatusChip";
import { toast } from 'react-hot-toast';

export interface Banner {
  id: number;
  title: string;
  subtitle?: string;
  cta?: string;
  imageUrl: string;
  isActive: boolean;
  createdAt: string;
}

const Banners = () => {
  const [banners, setBanners] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchBanners = async () => {
    setLoading(true);
    try {
      const response = await bannerAPI.getAll();
      setBanners(response.data);
    } catch (error) {
      console.error("Error fetching banners:", error);
      toast.error("Failed to fetch banners");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleAdd = () => {
    setSelectedBanner(null);
    setOpen(true);
  };

  const handleEdit = (banner: any) => {
    setSelectedBanner(banner);
    setOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this banner?")) {
      try {
        await bannerAPI.delete(id);
        fetchBanners();
      } catch (error) {
        console.error("Error deleting banner:", error);
        toast.error("Failed to delete banner");
      }
    }
  };

  const handleToggleStatus = async (banner: any) => {
    try {
      await bannerAPI.update(banner.id, {
        ...banner,
        isActive: !banner.isActive,
      });
      fetchBanners();
      toast.success("Banner status updated");
    } catch (error) {
      console.error("Error toggling banner status:", error);
      toast.error("Failed to update banner status");
    }
  };

  const handleSave = async (formData: any) => {
    try {
      if (selectedBanner) {
        await bannerAPI.update((selectedBanner as any).id, formData);
      } else {
        await bannerAPI.create(formData);
      }
      setOpen(false);
      fetchBanners();
      toast.success(selectedBanner ? "Banner updated successfully" : "Banner created successfully");
    } catch (error) {
      console.error("Error saving banner:", error);
      toast.error("Failed to save banner");
    }
  };

  const columns: GridColDef[] = [
    {
      field: "imageUrl",
      headerName: "Banner",
      width: 150,
      renderCell: (params) => (
        <Box
          component="img"
          sx={{
            height: 45,
            width: 100,
            objectFit: "cover",
            borderRadius: "8px",
            mt: 0.5,
            border: "1px solid #f1f5f9"
          }}
          src={
            params.value?.startsWith("http")
              ? params.value
              : `${IMAGE_BASE_URL}${params.value}`
          }
          alt="banner"
        />
      ),
    },
    {
      field: "title",
      headerName: "Title",
      flex: 1,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight={600}>
          {params.value}
        </Typography>
      )
    },
    { field: "subtitle", headerName: "Sub Title", flex: 1 },
    { field: "cta", headerName: "CTA", width: 120 },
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
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
      },
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <Box>
          <Tooltip title="Edit">
            <IconButton onClick={() => handleEdit(params.row)} color="primary" size="small">
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title={params.row.isActive ? "Deactivate" : "Activate"}>
            <IconButton onClick={() => handleToggleStatus(params.row)} color="info" size="small">
              {params.row.isActive ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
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
        title="Banner Management"
        buttonLabel="Add Banner"
        onButtonClick={handleAdd}
      />

      <DataGrid
        rows={banners}
        columns={columns}
        autoHeight
        loading={loading}
        disableRowSelectionOnClick
        sx={{
          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
          "& .MuiDataGrid-cell:focus": { outline: "none" }
        }}
      />

      <BannerDialog
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={handleSave}
        rowData={selectedBanner}
      />
    </Box>
  );
};

export default Banners;
