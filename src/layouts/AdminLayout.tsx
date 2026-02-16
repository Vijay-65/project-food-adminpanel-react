import * as React from "react";
import {
  alpha,
  styled,
  type CSSObject,
  type Theme,
} from "@mui/material/styles";
import {
  Avatar,
  //   Badge,
  Box,
  CssBaseline,
  Divider,
  FormControl,
  IconButton,
  InputBase,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Select,
  Toolbar,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar from "@mui/material/AppBar";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ImageIcon from "@mui/icons-material/Image";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import CategoryIcon from "@mui/icons-material/Category";
import ReceiptIcon from "@mui/icons-material/Receipt";
import SettingsIcon from "@mui/icons-material/Settings";
import SearchIcon from "@mui/icons-material/Search";
import { Outlet, useNavigate } from "react-router-dom";
import NotificationsIcon from "@mui/icons-material/Notifications";
import DarkModeIcon from "@mui/icons-material/DarkMode";

import LightModeIcon from "@mui/icons-material/LightMode";
import PeopleIcon from "@mui/icons-material/People";


const drawerWidth = 240;

/* ---------------- drawer styles ---------------- */

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(3),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "20ch",
    },
  },
}));

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})<{ open?: boolean }>(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(["width", "margin"]),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
  }),
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})<{ open?: boolean }>(({ theme, open }) => ({
  width: drawerWidth,
  whiteSpace: "nowrap",
  flexShrink: 0,
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme),
  }),
}));

/* ---------------- component ---------------- */

const menuItems = [
  { label: "Dashboard", icon: <DashboardIcon />, path: "/admin/dashboard" },
  { label: "Banners", icon: <ImageIcon />, path: "/admin/banners" },
  { label: "Products", icon: <ShoppingBagIcon />, path: "/admin/products" },
  { label: "Categories", icon: <CategoryIcon />, path: "/admin/categories" },
  { label: "Customers", icon: <PeopleIcon />, path: "/admin/customers" },
  { label: "Orders", icon: <ReceiptIcon />, path: "/admin/orders" },

  { label: "Settings", icon: <SettingsIcon />, path: "/admin/settings" },
];

const AdminLayout = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [open, setOpen] = React.useState(true); // Default open for better desktop experience

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [language, setLanguage] = React.useState("en");
  const [darkMode, setDarkMode] = React.useState(false);

  const userMenuOpen = Boolean(anchorEl);

  return (
    <Box sx={{ display: "flex", bgcolor: "background.default", minHeight: "100vh" }}>
      <CssBaseline />

      {/* Top AppBar */}
      <AppBar
        position="fixed"
        open={open}
        elevation={0}
        sx={{
          bgcolor: "background.paper",
          color: "text.primary",
          borderBottom: "1px solid",
          borderColor: "divider",
          backdropFilter: "blur(8px)",
          backgroundColor: (theme) => alpha(theme.palette.background.paper, 0.8),
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between", px: { xs: 2, sm: 3 } }}>
          {/* LEFT */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setOpen(true)}
              sx={{ mr: 2, ...(open && { display: "none" }) }}
            >
              <MenuIcon />
            </IconButton>

            <Typography
              variant="h6"
              noWrap
              sx={{
                fontWeight: 900,
                letterSpacing: "-1px",
                color: "primary.main",
                display: { xs: "none", sm: "block" },
                textTransform: 'uppercase'
              }}
            >
              Food<Box component="span" sx={{ color: "text.primary" }}>Admin</Box>
            </Typography>

            <Search sx={{ bgcolor: "background.default", borderRadius: "24px", border: '1px solid', borderColor: 'divider' }}>
              <SearchIconWrapper>
                <SearchIcon sx={{ color: "text.secondary" }} />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Search anything…"
                sx={{ color: "text.primary" }}
              />
            </Search>
          </Box>

          {/* RIGHT */}
          <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.5, sm: 1.5 } }}>
            {/* Language */}
            <FormControl size="small" sx={{ minWidth: 70, display: { xs: "none", md: "block" } }}>
              <Select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                variant="standard"
                disableUnderline
                sx={{ fontWeight: 600, fontSize: "0.875rem" }}
              >
                <MenuItem value="en">EN</MenuItem>
                <MenuItem value="ta">TA</MenuItem>
                <MenuItem value="hi">HI</MenuItem>
              </Select>
            </FormControl>

            {/* Dark Mode */}
            <Tooltip title="Toggle theme">
              <IconButton
                onClick={() => setDarkMode(!darkMode)}
                sx={{ bgcolor: "background.default" }}
              >
                {darkMode ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
              </IconButton>
            </Tooltip>

            {/* Notifications */}
            <IconButton sx={{ bgcolor: "background.default" }}>
              <NotificationsIcon fontSize="small" />
            </IconButton>

            <Divider orientation="vertical" flexItem sx={{ mx: 1, height: 24, my: "auto" }} />

            {/* User Menu */}
            <Box
              onClick={(e) => setAnchorEl(e.currentTarget)}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                cursor: "pointer",
                p: 0.5,
                borderRadius: "12px",
                "&:hover": { bgcolor: "background.default" }
              }}
            >
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  bgcolor: "primary.main",
                  fontSize: "0.875rem",
                  fontWeight: 700
                }}
              >
                AD
              </Avatar>
              <Box sx={{ display: { xs: "none", lg: "block" } }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                  Admin User
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Super Admin
                </Typography>
              </Box>
            </Box>

            <Menu
              anchorEl={anchorEl}
              open={userMenuOpen}
              onClose={() => setAnchorEl(null)}
              PaperProps={{
                sx: {
                  mt: 1.5,
                  borderRadius: "16px",
                  minWidth: 180,
                  boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
                  border: "1px solid #f1f5f9"
                }
              }}
            >
              <MenuItem onClick={() => navigate("/admin/settings")} sx={{ py: 1.5 }}>
                <ListItemIcon><SettingsIcon fontSize="small" /></ListItemIcon>
                Profile Settings
              </MenuItem>
              <Divider />
              <MenuItem
                onClick={() => {
                  setAnchorEl(null);
                  localStorage.removeItem('token');
                  localStorage.removeItem('user');
                  navigate("/login");
                }}
                sx={{ py: 1.5, color: "error.main" }}
              >
                Logout
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        variant="permanent"
        open={open}
        PaperProps={{
          sx: {
            borderRight: "1px dashed",
            borderColor: "divider",
          }
        }}
      >
        <DrawerHeader sx={{ px: 2, justifyContent: open ? "space-between" : "center" }}>
          {open && (
            <Typography variant="h6" sx={{ fontWeight: 800, color: "primary.main" }}>
              DASHBOARD
            </Typography>
          )}
          <IconButton onClick={() => setOpen(!open)}>
            {open ? <ChevronLeftIcon /> : <MenuIcon />}
          </IconButton>
        </DrawerHeader>

        <Divider sx={{ borderStyle: "dashed" }} />

        <List sx={{ px: 1.5, py: 2 }}>
          {menuItems.map((item) => {
            const isActive = window.location.pathname === item.path;
            return (
              <ListItem key={item.path} disablePadding sx={{ display: "block", mb: 0.5 }}>
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    minHeight: 48,
                    justifyContent: open ? "initial" : "center",
                    px: 2,
                    borderRadius: "24px",
                    bgcolor: isActive ? alpha(theme.palette.primary.main, 0.1) : "transparent",
                    color: isActive ? "primary.main" : "text.secondary",
                    "&:hover": {
                      bgcolor: alpha(theme.palette.primary.main, 0.05),
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: open ? 2 : "auto",
                      justifyContent: "center",
                      color: isActive ? "primary.main" : "inherit",
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: "0.875rem",
                      fontWeight: isActive ? 700 : 500,
                    }}
                    sx={{ opacity: open ? 1 : 0 }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Drawer>

      {/* Page Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 4 },
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default AdminLayout;
