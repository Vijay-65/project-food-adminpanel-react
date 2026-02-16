import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useRef, useState } from "react";
import type { Banner } from "../pages/Banners";
import { IMAGE_BASE_URL } from "../api/api";

export interface BannerFormData {
  title: string;
  subtitle?: string;
  cta?: string;
  imageFile: File | null;
  isActive: boolean;
}

interface BannerDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: BannerFormData) => void;
  rowData: Banner | null;
}

const BannerDialog = ({
  open,
  onClose,
  onSubmit,
  rowData,
}: BannerDialogProps) => {
  const isEditMode = Boolean(rowData);

  const [form, setForm] = useState<BannerFormData>({
    title: "",
    subtitle: "",
    cta: "",
    imageFile: null,
    isActive: true,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (rowData && open) {
      // EDIT MODE
      setForm({
        title: rowData.title,
        subtitle: rowData.subtitle || "",
        cta: (rowData as any).cta || "",
        imageFile: null,
        isActive: rowData.isActive,
      });

      if (rowData.imageUrl) {
        const imageUrl = rowData.imageUrl.startsWith('blob:') || rowData.imageUrl.startsWith('http')
          ? rowData.imageUrl
          : `${IMAGE_BASE_URL}${rowData.imageUrl}`;
        setPreview(imageUrl);
      } else {
        setPreview(null);
      }
    } else if (!rowData && open) {
      // ADD MODE
      // eslint-disable-next-line react-hooks/immutability
      resetForm();
    }
  }, [rowData, open]);

  const resetForm = () => {
    setForm({
      title: "",
      subtitle: "",
      cta: "",
      imageFile: null,
      isActive: true,
    });

    setPreview(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleBoxClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (!file || !file.type.startsWith("image/")) return;

    setForm({ ...form, imageFile: file });
    setPreview(URL.createObjectURL(file));
  };

  const handleChange =
    (field: keyof BannerFormData) =>
      (event: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [field]: event.target.value });
      };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setForm({ ...form, imageFile: file });
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = () => {
    onSubmit(form);
    console.log("formData :", form);
    onClose();
    setTimeout(() => {
      resetForm();
    }, 2000);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{isEditMode ? "Edit Banner" : "Add Banner"}</DialogTitle>

      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            label="Title"
            fullWidth
            required
            value={form.title}
            onChange={handleChange("title")}
          />

          <TextField
            label="Subtitle"
            fullWidth
            value={form.subtitle}
            onChange={handleChange("subtitle")}
          />

          <TextField
            label="Call to Action (CTA)"
            fullWidth
            value={form.cta}
            onChange={handleChange("cta")}
            placeholder="e.g. Order Now"
          />

          <Box>
            <input
              ref={fileInputRef}
              hidden
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            <Box
              onClick={handleBoxClick}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              sx={{
                border: "2px dashed",
                borderColor: isDragging ? "primary.main" : "divider",
                borderRadius: 2,
                p: 3,
                textAlign: "center",
                cursor: "pointer",
                bgcolor: isDragging ? "action.hover" : "transparent",
                transition: "0.2s",
              }}
            >
              <Typography variant="body1" fontWeight={500}>
                Click to upload or drag & drop
              </Typography>

              <Typography variant="body2" color="text.secondary">
                PNG, JPG up to 5MB
              </Typography>
            </Box>

            {preview && (
              <Box mt={2}>
                <Typography variant="body2" color="text.secondary">
                  Preview
                </Typography>
                <Box
                  component="img"
                  src={preview}
                  sx={{
                    mt: 1,
                    width: "100%",
                    maxHeight: 200,
                    objectFit: "cover",
                    borderRadius: 1,
                  }}
                />
              </Box>
            )}
          </Box>

          <Stack direction="row" alignItems="center" spacing={1}>
            <Switch
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
            />
            <Typography>Active</Typography>
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          {isEditMode ? "Save Changes" : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default BannerDialog;
