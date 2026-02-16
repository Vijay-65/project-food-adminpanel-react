import {
  Box,
  Button,
  Divider,
  Stack,
  Switch,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { toast } from 'react-hot-toast';

/* ===================== TYPES ===================== */
interface BusinessSettings {
  name: string;
  phone: string;
  address: string;
  currency: string;
}

interface OrderSettings {
  autoAccept: boolean;
  allowCancellation: boolean;
  minOrderAmount: number;
}

interface PaymentSettings {
  enableCOD: boolean;
  enableUPI: boolean;
  enableCard: boolean;
  platformCommission: number;
}

interface DeliverySettings {
  deliveryEnabled: boolean;
  deliveryRadiusKm: number;
  deliveryFee: number;
  freeDeliveryAbove: number;
}

/* ===================== COMPONENT ===================== */
const Settings = () => {
  const [tab, setTab] = useState(0);

  /* ---------- STATE ---------- */
  const [business, setBusiness] = useState<BusinessSettings>({
    name: "Foodie Hub",
    phone: "9876543210",
    address: "Chennai, India",
    currency: "INR",
  });

  const [orders, setOrders] = useState<OrderSettings>({
    autoAccept: true,
    allowCancellation: true,
    minOrderAmount: 99,
  });

  const [payments, setPayments] = useState<PaymentSettings>({
    enableCOD: true,
    enableUPI: true,
    enableCard: true,
    platformCommission: 10,
  });

  const [delivery, setDelivery] = useState<DeliverySettings>({
    deliveryEnabled: true,
    deliveryRadiusKm: 10,
    deliveryFee: 40,
    freeDeliveryAbove: 499,
  });

  /* ---------- SAVE HANDLER ---------- */
  const handleSave = () => {
    const payload = {
      business,
      orders,
      payments,
      delivery,
    };

    console.log("SETTINGS PAYLOAD :", payload);
    toast.success("Settings saved successfully!");
  };

  return (
    <Box>
      <PageHeader title="System Settings" />

      <Tabs value={tab} onChange={(_, v) => setTab(v)}>
        <Tab label="Business" />
        <Tab label="Orders" />
        <Tab label="Payments" />
        <Tab label="Delivery" />
      </Tabs>

      <Divider sx={{ mb: 3 }} />

      {/* ================= BUSINESS ================= */}
      {tab === 0 && (
        <Stack spacing={2} maxWidth={500}>
          <TextField
            label="Business Name"
            value={business.name}
            onChange={(e) => setBusiness({ ...business, name: e.target.value })}
          />
          <TextField
            label="Phone"
            value={business.phone}
            onChange={(e) =>
              setBusiness({ ...business, phone: e.target.value })
            }
          />
          <TextField
            label="Address"
            multiline
            rows={2}
            value={business.address}
            onChange={(e) =>
              setBusiness({ ...business, address: e.target.value })
            }
          />
          <TextField
            label="Currency"
            value={business.currency}
            onChange={(e) =>
              setBusiness({ ...business, currency: e.target.value })
            }
          />
        </Stack>
      )}

      {/* ================= ORDERS ================= */}
      {tab === 1 && (
        <Stack spacing={2} maxWidth={500}>
          <Stack direction="row" justifyContent="space-between">
            <Typography>Auto Accept Orders</Typography>
            <Switch
              checked={orders.autoAccept}
              onChange={(e) =>
                setOrders({ ...orders, autoAccept: e.target.checked })
              }
            />
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography>Allow Cancellation</Typography>
            <Switch
              checked={orders.allowCancellation}
              onChange={(e) =>
                setOrders({ ...orders, allowCancellation: e.target.checked })
              }
            />
          </Stack>

          <TextField
            label="Minimum Order Amount"
            type="number"
            value={orders.minOrderAmount}
            onChange={(e) =>
              setOrders({
                ...orders,
                minOrderAmount: Number(e.target.value),
              })
            }
          />
        </Stack>
      )}

      {/* ================= PAYMENTS ================= */}
      {tab === 2 && (
        <Stack spacing={2} maxWidth={500}>
          <Stack direction="row" justifyContent="space-between">
            <Typography>Enable COD</Typography>
            <Switch
              checked={payments.enableCOD}
              onChange={(e) =>
                setPayments({ ...payments, enableCOD: e.target.checked })
              }
            />
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography>Enable UPI</Typography>
            <Switch
              checked={payments.enableUPI}
              onChange={(e) =>
                setPayments({ ...payments, enableUPI: e.target.checked })
              }
            />
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography>Enable Card</Typography>
            <Switch
              checked={payments.enableCard}
              onChange={(e) =>
                setPayments({ ...payments, enableCard: e.target.checked })
              }
            />
          </Stack>

          <TextField
            label="Platform Commission (%)"
            type="number"
            value={payments.platformCommission}
            onChange={(e) =>
              setPayments({
                ...payments,
                platformCommission: Number(e.target.value),
              })
            }
          />
        </Stack>
      )}

      {/* ================= DELIVERY ================= */}
      {tab === 3 && (
        <Stack spacing={2} maxWidth={500}>
          <Stack direction="row" justifyContent="space-between">
            <Typography>Delivery Enabled</Typography>
            <Switch
              checked={delivery.deliveryEnabled}
              onChange={(e) =>
                setDelivery({
                  ...delivery,
                  deliveryEnabled: e.target.checked,
                })
              }
            />
          </Stack>

          <TextField
            label="Delivery Radius (KM)"
            type="number"
            value={delivery.deliveryRadiusKm}
            onChange={(e) =>
              setDelivery({
                ...delivery,
                deliveryRadiusKm: Number(e.target.value),
              })
            }
          />

          <TextField
            label="Delivery Fee (₹)"
            type="number"
            value={delivery.deliveryFee}
            onChange={(e) =>
              setDelivery({
                ...delivery,
                deliveryFee: Number(e.target.value),
              })
            }
          />

          <TextField
            label="Free Delivery Above (₹)"
            type="number"
            value={delivery.freeDeliveryAbove}
            onChange={(e) =>
              setDelivery({
                ...delivery,
                freeDeliveryAbove: Number(e.target.value),
              })
            }
          />
        </Stack>
      )}

      <Divider sx={{ my: 3 }} />

      <Button variant="contained" onClick={handleSave}>
        Save Settings
      </Button>
    </Box>
  );
};

export default Settings;
