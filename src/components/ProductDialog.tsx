import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { IMAGE_BASE_URL } from "../api/api";

export interface ProductFormData {
  name: string;
  category: string;
  price: number;
  discountPrice?: number;
  description?: string;
  stock: number;
  isFeatured: boolean;
  imageFile: File | null;
  isActive: boolean;
}

interface ProductDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ProductFormData) => void;
  rowData?: {
    name: string;
    category: string;
    price: number;
    discountPrice?: number;
    description?: string;
    stock: number;
    isFeatured: boolean;
    imageUrl: string;
    isActive: boolean;
  } | null;
  categories: any[];
}

const ProductDialog = ({
  open,
  onClose,
  onSubmit,
  rowData,
  categories,
}: ProductDialogProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<ProductFormData>({
    name: "",
    category: "",
    price: 0,
    discountPrice: undefined,
    description: "",
    stock: 0,
    isFeatured: false,
    imageFile: null,
    isActive: true,
  });

  const [preview, setPreview] = useState<string>("");

  useEffect(() => {
    if (rowData) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        name: rowData.name,
        category: rowData.category,
        price: rowData.price,
        discountPrice: rowData.discountPrice,
        description: rowData.description || "",
        stock: rowData.stock,
        isFeatured: rowData.isFeatured,
        imageFile: null,
        isActive: rowData.isActive,
      });
      if (rowData.imageUrl) {
        const imageUrl = rowData.imageUrl.startsWith('blob:') || rowData.imageUrl.startsWith('http')
          ? rowData.imageUrl
          : `${IMAGE_BASE_URL}${rowData.imageUrl}`;
        setPreview(imageUrl);
      } else {
        setPreview("");
      }
    } else {
      setFormData({
        name: "",
        category: "",
        price: 0,
        discountPrice: undefined,
        description: "",
        stock: 0,
        isFeatured: false,
        imageFile: null,
        isActive: true,
      });
      setPreview("");
    }
  }, [rowData, open]);

  const handleChange =
    (field: keyof ProductFormData) =>
      (event: React.ChangeEvent<HTMLInputElement>) => {
        const value =
          field === "price" || field === "discountPrice" || field === "stock"
            ? Number(event.target.value)
            : event.target.value;

        setFormData((prev) => ({
          ...prev,
          [field]: value,
        }));
      };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFormData((prev) => ({
      ...prev,
      imageFile: file,
    }));

    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{rowData ? "Edit Product" : "Add Product"}</DialogTitle>

      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            label="Product Name"
            fullWidth
            value={formData.name}
            onChange={handleChange("name")}
            required
          />

          <TextField
            label="Category"
            select
            fullWidth
            value={formData.category}
            onChange={handleChange("category")}
            required
          >
            {categories.map((cat) => (
              <MenuItem key={cat.id} value={cat.name}>
                {cat.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Description"
            fullWidth
            multiline
            rows={3}
            value={formData.description}
            onChange={handleChange("description")}
          />

          <Stack direction="row" spacing={2}>
            <TextField
              label="Price"
              type="number"
              fullWidth
              value={formData.price}
              onChange={handleChange("price")}
              required
            />

            <TextField
              label="Discount Price"
              type="number"
              fullWidth
              value={formData.discountPrice ?? ""}
              onChange={handleChange("discountPrice")}
            />
          </Stack>

          <TextField
            label="Stock Quantity"
            type="number"
            fullWidth
            value={formData.stock}
            onChange={handleChange("stock")}
            required
          />

          {/* Image Upload */}
          <Box>
            <Button
              variant="outlined"
              onClick={() => fileInputRef.current?.click()}
            >
              Upload Product Image
            </Button>

            <input
              ref={fileInputRef}
              type="file"
              hidden
              accept="image/*"
              onChange={handleImageChange}
            />

            {preview && (
              <Box mt={2}>
                <img
                  src={preview}
                  alt="preview"
                  style={{
                    width: 120,
                    height: 120,
                    objectFit: "cover",
                    borderRadius: 8,
                  }}
                />
              </Box>
            )}
          </Box>

          {/* Featured and Active Switches */}
          <Stack direction="row" spacing={4}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Switch
                checked={formData.isFeatured}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    isFeatured: e.target.checked,
                  }))
                }
              />
              <Typography>Featured</Typography>
            </Stack>

            <Stack direction="row" alignItems="center" spacing={1}>
              <Switch
                checked={formData.isActive}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    isActive: e.target.checked,
                  }))
                }
              />
              <Typography>{formData.isActive ? "Active" : "Inactive"}</Typography>
            </Stack>
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!formData.name || !formData.category}
        >
          {rowData ? "Update" : "Create"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductDialog;
