import {
  Box,
  Card,
  CardContent,
  Grid,
  Stack,
  Typography,
  alpha,
  useTheme,
  Avatar,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import PeopleIcon from "@mui/icons-material/People";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PageHeader from "../components/PageHeader";

const stats = [
  {
    label: "Total Revenue",
    value: "₹1,28,430",
    icon: <AttachMoneyIcon />,
    color: "#ff4d00", // Brand Primary
    trend: "+12.5%",
  },
  {
    label: "Total Orders",
    value: "456",
    icon: <ShoppingBagIcon />,
    color: "#ffb800", // Brand Secondary
    trend: "+8.2%",
  },
  {
    label: "New Customers",
    value: "89",
    icon: <PeopleIcon />,
    color: "#10b981",
    trend: "+5.4%",
  },
  {
    label: "Active Products",
    value: "28",
    icon: <TrendingUpIcon />,
    color: "#f59e0b",
    trend: "+2.1%",
  },
];

const Dashboard = () => {
  const theme = useTheme();

  return (
    <Box>
      <PageHeader title="Dashboard Overview" />

      <Grid container spacing={3}>
        {stats.map((stat, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
            <Card
              sx={{
                position: "relative",
                overflow: "hidden",
                transition: "transform 0.2s",
                "&:hover": { transform: "translateY(-4px)" },
                "&:after": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "80px",
                  height: "80px",
                  background: `linear-gradient(135deg, ${alpha(
                    stat.color,
                    0.1
                  )} 0%, ${alpha(stat.color, 0.05)} 100%)`,
                  borderRadius: "0 0 0 100%",
                },
              }}
            >
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box
                    sx={{
                      display: "flex",
                      p: 1.5,
                      borderRadius: "12px",
                      bgcolor: alpha(stat.color, 0.1),
                      color: stat.color,
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary" fontWeight={600}>
                      {stat.label}
                    </Typography>
                    <Typography variant="h5" fontWeight={700}>
                      {stat.value}
                    </Typography>
                  </Box>
                </Stack>
                <Box sx={{ mt: 2, display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "success.main",
                      fontWeight: 700,
                      bgcolor: alpha(theme.palette.success.main, 0.1),
                      px: 1,
                      borderRadius: "6px",
                    }}
                  >
                    {stat.trend}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    vs last month
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}

        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                Sales Analytics
              </Typography>
              <Box
                sx={{
                  height: 300,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "#f8fafc",
                  borderRadius: "12px",
                  border: "2px dashed #e2e8f0",
                  mt: 2
                }}
              >
                <Stack alignItems="center" spacing={1}>
                  <TrendingUpIcon sx={{ fontSize: 48, color: "divider" }} />
                  <Typography color="text.secondary" fontWeight={500}>
                    Interactive Charts Integration Coming Soon
                  </Typography>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                Recent Activity
              </Typography>
              <Stack spacing={3} mt={2}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Stack key={i} direction="row" spacing={2} alignItems="center">
                    <Avatar
                      sx={{
                        width: 36,
                        height: 36,
                        fontSize: "0.875rem",
                        bgcolor: i % 2 === 0 ? "primary.light" : "secondary.light",
                        fontWeight: 700
                      }}
                    >
                      {String.fromCharCode(64 + i)}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" fontWeight={700}>
                        {i % 2 === 0 ? "New order placed" : "Payment received"}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {i * 12} minutes ago
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={700} mb={3}>
                Recent Orders
              </Typography>
              <TableContainer component={Paper} elevation={0} sx={{ border: "1px solid", borderColor: "divider", borderRadius: "16px", overflow: "hidden" }}>
                <Table>
                  <TableHead sx={{ bgcolor: "background.default" }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700 }}>Order ID</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Customer</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700 }}>Amount</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {[
                      { id: "#ORD-1001", name: "Arun Kumar", status: "Completed", amount: "₹350.00", color: "success" },
                      { id: "#ORD-1002", name: "Vijay Singh", status: "Processing", amount: "₹1,240.00", color: "primary" },
                      { id: "#ORD-1003", name: "Rahul Sharma", status: "Pending", amount: "₹520.00", color: "warning" },
                      { id: "#ORD-1004", name: "Priya Devi", status: "Cancelled", amount: "₹150.00", color: "error" },
                    ].map((row) => (
                      <TableRow key={row.id} sx={{ "&:hover": { bgcolor: "#fcfcfc" } }}>
                        <TableCell sx={{ fontWeight: 600 }}>{row.id}</TableCell>
                        <TableCell>{row.name}</TableCell>
                        <TableCell>
                          <Box
                            sx={{
                              display: "inline-block",
                              px: 1.5,
                              py: 0.5,
                              borderRadius: "8px",
                              fontSize: "0.75rem",
                              fontWeight: 700,
                              bgcolor: alpha((theme.palette as any)[row.color]?.main || "#ccc", 0.1),
                              color: (theme.palette as any)[row.color]?.main || "#666"
                            }}
                          >
                            {row.status}
                          </Box>
                        </TableCell>
                        <TableCell align="right" sx={{ fontWeight: 700 }}>{row.amount}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
