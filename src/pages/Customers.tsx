import { Box, Typography, IconButton, Tooltip } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import api, { orderAPI } from "../api/api";
import PageHeader from "../components/PageHeader";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { toast } from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    address?: string;
    role: string;
    createdAt: string;
    // Aggregated fields
    latestStatus?: string;
    itemsCount?: number;
    couponApplied?: boolean;
}

const Customers = () => {
    const navigate = useNavigate();
    const [rows, setRows] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [usersRes, ordersRes] = await Promise.all([
                api.get('/users'),
                orderAPI.getAll()
            ]);

            const customers = usersRes.data.filter((u: any) => u.role === 'customer');
            const orders = ordersRes.data;

            // Aggregate order info for each customer
            const aggregated = customers.map((user: any) => {
                const customerOrders = orders.filter((o: any) => o.customerEmail === user.email);
                const latestOrder = customerOrders.length > 0
                    ? customerOrders.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0]
                    : null;

                return {
                    ...user,
                    latestStatus: latestOrder ? latestOrder.status : 'No Orders',
                    itemsCount: latestOrder ? (Array.isArray(latestOrder.items) ? latestOrder.items.length : 0) : 0,
                    couponApplied: latestOrder ? !!latestOrder.couponApplied : false,
                };
            });

            setRows(aggregated);
        } catch (error) {
            console.error("Error fetching customers data:", error);
            toast.error("Failed to load customer dashboard");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDelete = async (id: number) => {
        if (window.confirm("Are you sure you want to delete this customer?")) {
            try {
                await api.delete(`/users/${id}`);
                fetchData();
                toast.success("Customer removed successfully");
            } catch (error) {
                console.error("Error deleting customer:", error);
                toast.error("Failed to delete customer");
            }
        }
    };

    const columns: GridColDef[] = [
        {
            field: "fullName",
            headerName: "Name",
            flex: 1.2,
            valueGetter: (_, row) => `${row.firstName || ''} ${row.lastName || ''}`,
            renderCell: (params) => (

                <Typography variant="body2" fontWeight={600}>
                    {params.value}
                </Typography>
            )
        },
        { field: "email", headerName: "Email", flex: 1.2 },
        { field: "address", headerName: "Address", flex: 1.5 },
        {
            field: "password",
            headerName: "Password",
            width: 120,
            renderCell: () => <Typography variant="body2" color="text.secondary">********</Typography>
        },
        {
            field: "latestStatus",
            headerName: "Latest Order",
            width: 140,
            renderCell: (params) => (
                <Box
                    sx={{
                        px: 1.5,
                        py: 0.5,
                        borderRadius: "8px",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        bgcolor: params.value === "No Orders" ? "grey.100" : "info.light",
                        color: params.value === "No Orders" ? "grey.600" : "info.dark",
                        textTransform: "capitalize"
                    }}
                >
                    {params.value}
                </Box>
            ),
        },
        {
            field: "itemsCount",
            headerName: "Items",
            width: 90,
            align: 'center',
            headerAlign: 'center',
        },
        {
            field: "couponApplied",
            headerName: "Coupon",
            width: 110,
            renderCell: (params) => (
                <Typography variant="body2" sx={{ color: params.value ? 'success.main' : 'text.secondary', fontWeight: params.value ? 700 : 400 }}>
                    {params.value ? "Applied" : "None"}
                </Typography>
            )
        },
        {
            field: "actions",
            headerName: "Actions",
            width: 120,
            sortable: false,
            renderCell: (params) => (
                <Box>
                    <Tooltip title="View Orders">
                        <IconButton
                            onClick={() => navigate(`/admin/orders?customer=${params.row.email}`)}
                            color="info"
                            size="small"
                        >
                            <VisibilityIcon fontSize="small" />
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
            <PageHeader title="Customer Insights" />

            <DataGrid
                rows={rows}
                columns={columns}
                autoHeight
                loading={loading}
                disableRowSelectionOnClick
                sx={{
                    mt: 3,
                    bgcolor: 'white',
                    borderRadius: '16px',
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    "& .MuiDataGrid-cell:focus": { outline: "none" },
                    "& .MuiDataGrid-columnHeaders": {
                        bgcolor: 'grey.50',
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                    }
                }}
            />
        </Box>
    );
};

export default Customers;


