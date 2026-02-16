import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { orderAPI } from "../api/api";
import PageHeader from "../components/PageHeader";
import { toast } from 'react-hot-toast';


/* ===================== TYPES ===================== */
export interface Order {
  id: number;
  customerName: string;
  customerEmail: string;
  totalAmount: number;
  status:
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";
  items: any;
  createdAt: string;
}


/* ===================== COMPONENT ===================== */
const Orders = () => {
  const [searchParams] = useSearchParams();
  const customerEmailFilter = searchParams.get('customer');
  const [rows, setRows] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [viewOrder, setViewOrder] = useState<Order | null>(null);
  const [editOrder, setEditOrder] = useState<Order | null>(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await orderAPI.getAll();
      let orders = response.data;

      // Filter by customer email if provided in URL
      if (customerEmailFilter) {
        orders = orders.filter((o: Order) => o.customerEmail === customerEmailFilter);
      }

      setRows(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [customerEmailFilter]);


  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: "Order ID",
      width: 130,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight={700}>
          #ORD-{params.value}
        </Typography>
      )
    },
    { field: "customerName", headerName: "Customer", flex: 1 },
    { field: "customerEmail", headerName: "Email", flex: 1 },

    {
      field: "totalAmount",
      headerName: "Total Amount",
      width: 140,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight={700} color="primary.main">
          ₹{params.value}
        </Typography>
      )
    },
    {
      field: "status",
      headerName: "Order Status",
      width: 170,
      renderCell: (params) => (
        <Box
          sx={{
            px: 1.5,
            py: 0.5,
            borderRadius: "24px",
            fontSize: "0.75rem",
            fontWeight: 800,
            bgcolor: params.value === "delivered" ? "success.main" : "secondary.main",
            color: params.value === "delivered" ? "white" : "white",
            textTransform: "capitalize",
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
          }}
        >
          {params.value}
        </Box>
      ),
    },
    {
      field: "createdAt",
      headerName: "Date",
      width: 120,
      valueFormatter: (value: any) => new Date(value).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short'
      })
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Tooltip title="View Details">
            <IconButton
              size="small"
              color="primary"
              onClick={() => setViewOrder(params.row)}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Update Status">
            <IconButton
              size="small"
              color="secondary"
              onClick={() => setEditOrder(params.row)}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

  return (
    <Box>
      <PageHeader title="Order Management" />

      <DataGrid
        rows={rows}
        columns={columns}
        autoHeight
        loading={loading}
        disableRowSelectionOnClick
        sx={{
          bgcolor: "background.paper",
          borderRadius: "16px",
          border: '1px solid',
          borderColor: 'divider',
          "& .MuiDataGrid-columnHeaders": {
            bgcolor: "background.default",
            fontWeight: 800,
            color: "text.primary",
          },
          "& .MuiDataGrid-cell": {
            borderBottom: "1px solid",
            borderColor: "divider",
          },
          "& .MuiDataGrid-cell:focus": { outline: "none" }
        }}
      />

      {viewOrder && (
        <Dialog open onClose={() => setViewOrder(null)} maxWidth="sm" fullWidth>
          <DialogTitle>Order Details</DialogTitle>

          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">Order ID</Typography>
                <Typography variant="body1" fontWeight={600}>#ORD-{viewOrder.id}</Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">Customer</Typography>
                <Typography variant="body1" fontWeight={600}>
                  {viewOrder.customerName} {viewOrder.customerEmail ? `(${viewOrder.customerEmail})` : ''}
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>Items</Typography>
                {viewOrder.items && Array.isArray(viewOrder.items) ? (
                  <Stack spacing={1}>
                    {viewOrder.items.map((item: any, idx: number) => (
                      <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', p: 1, bgcolor: 'background.default', borderRadius: 1 }}>
                        <Typography variant="body2">{item.name} x {item.quantity}</Typography>
                        <Typography variant="body2" fontWeight={700}>₹{item.price * item.quantity}</Typography>
                      </Box>
                    ))}
                  </Stack>
                ) : (
                  <Typography variant="body2">No items found</Typography>
                )}
              </Box>
              <Box sx={{ pt: 1, borderTop: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6">Total</Typography>
                <Typography variant="h6" color="primary">₹{viewOrder.totalAmount}</Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">Order Status</Typography>
                <Typography variant="body1" sx={{ textTransform: 'capitalize' }}>{viewOrder.status}</Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">Date</Typography>
                <Typography variant="body1">{new Date(viewOrder.createdAt).toLocaleString('en-IN')}</Typography>
              </Box>
            </Stack>
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setViewOrder(null)}>Close</Button>
          </DialogActions>
        </Dialog>
      )}

      {editOrder && (
        <Dialog open onClose={() => setEditOrder(null)} maxWidth="xs" fullWidth>
          <DialogTitle>Update Order Status</DialogTitle>

          <DialogContent>
            <TextField
              select
              fullWidth
              label="Order Status"
              value={editOrder.status}
              onChange={(e) =>
                setEditOrder({
                  ...editOrder,
                  status: e.target.value as Order["status"],
                })
              }
              SelectProps={{ native: true }}
              sx={{ mt: 2 }}
            >
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </TextField>
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setEditOrder(null)}>Cancel</Button>
            <Button
              variant="contained"
              onClick={async () => {
                try {
                  await orderAPI.updateStatus(editOrder.id, editOrder.status);
                  fetchOrders();
                  setEditOrder(null);
                  toast.success("Order status updated");
                } catch (error) {
                  console.error("Error updating status:", error);
                  toast.error("Failed to update status");
                }
              }}
            >
              Save
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
};

export default Orders;
