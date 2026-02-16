import { Button, Typography, Stack } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

interface PageHeaderProps {
    title: string;
    buttonLabel?: string;
    onButtonClick?: () => void;
}

const PageHeader = ({ title, buttonLabel, onButtonClick }: PageHeaderProps) => {
    return (
        <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mb: 4 }}
        >
            <Typography variant="h4" fontWeight={900} sx={{ letterSpacing: "-1px" }}>{title}</Typography>
            {buttonLabel && (
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={onButtonClick}
                    sx={{
                        px: 4,
                        py: 1,
                        borderRadius: "24px",
                        fontSize: "0.95rem",
                        boxShadow: "0 4px 12px rgba(255, 77, 0, 0.2)",
                    }}
                >
                    {buttonLabel}
                </Button>
            )}
        </Stack>
    );
};

export default PageHeader;
