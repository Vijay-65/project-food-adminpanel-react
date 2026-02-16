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
import type { Category } from "../pages/Categories";
import { IMAGE_BASE_URL } from "../api/api";

export interface CategoryFormData {
  name: string;
  description?: string;
  icon?: string;
  imageFile: File | null;
  isActive: boolean;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CategoryFormData) => void;
  rowData: Category | null;
}

const CategoryDialog = ({ open, onClose, onSubmit, rowData }: Props) => {
  const [form, setForm] = useState<CategoryFormData>({
    name: "",
    description: "",
    icon: "",
    imageFile: null,
    isActive: true,
  });

  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (rowData && open) {
      setForm({
        name: rowData.name,
        description: rowData.description || "",
        icon: rowData.icon || "",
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

      // eslint-disable-next-line react-hooks/immutability
      resetForm();
    }
  }, [rowData, open]);

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      icon: "",
      imageFile: null,
      isActive: true,
    });
    setPreview(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setForm({ ...form, imageFile: file });
    setPreview(URL.createObjectURL(file));
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {rowData ? "Edit Category" : "Add Category"}
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            label="Category Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <TextField
            label="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <TextField
            label="Icon (e.g. 🍔)"
            value={form.icon}
            onChange={(e) =>
              setForm({ ...form, icon: e.target.value })
            }
          />

          <Box>
            <input hidden ref={fileRef} type="file" onChange={handleImageChange} />
            <Button variant="outlined" onClick={() => fileRef.current?.click()}>
              Upload Image
            </Button>
            {preview && (
              <Box mt={2}>
                <Typography variant="body2">Preview</Typography>
                <Box
                  component="img"
                  src={preview}
                  sx={{ width: "100%", maxHeight: 200, borderRadius: 1 }}
                />
              </Box>
            )}
          </Box>

          <Stack direction="row" alignItems="center" spacing={1}>
            <Switch
              checked={form.isActive}
              onChange={(e) =>
                setForm({ ...form, isActive: e.target.checked })
              }
            />
            <Typography>Active</Typography>
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={() => onSubmit(form)}>
          {rowData ? "Save Changes" : "Add Category"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CategoryDialog;
