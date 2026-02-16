import { Chip } from "@mui/material";

interface StatusChipProps {
    isActive: boolean;
    label?: string;
    color?: 'primary' | 'secondary' | 'error' | 'success' | 'warning' | 'info' | 'default';
}

const StatusChip = ({ isActive, label, color }: StatusChipProps) => {
    return (
        <Chip
            label={label || (isActive ? "Active" : "Inactive")}
            size="small"
            color={color}
            sx={{
                fontWeight: 700,
                borderRadius: "12px",
                ...(!color && {
                    bgcolor: isActive ? "success.lighter" : "error.lighter",
                    color: isActive ? "success.dark" : "error.dark",
                    border: "1px solid",
                    borderColor: isActive ? "success.light" : "error.light",
                }),
                px: 1,
            }}
        />
    );
};

// Add lighter color variants to the theme if needed, but for now we'll use alpha or hardcoded
export default StatusChip;
