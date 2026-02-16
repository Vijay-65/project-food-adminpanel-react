import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#ff4d00', // food-webpage primary
            dark: '#cc3d00',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#ffb800',
            contrastText: '#1a1a1a',
        },
        success: {
            main: '#16a34a',
        },
        error: {
            main: '#dc2626',
        },
        background: {
            default: '#f8f9fa',
            paper: '#ffffff',
        },
        text: {
            primary: '#1a1a1a',
            secondary: '#6c757d',
        },
        divider: 'rgba(0, 0, 0, 0.08)',
    },
    typography: {
        fontFamily: '"Outfit", "Inter", "system-ui", "sans-serif"',
        h1: { fontWeight: 800 },
        h2: { fontWeight: 800 },
        h3: { fontWeight: 700 },
        h4: { fontWeight: 700 },
        h5: { fontWeight: 700 },
        h6: { fontWeight: 700 },
        button: {
            textTransform: 'none',
            fontWeight: 600,
        },
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 24, // Pill shape like food-webpage
                    padding: '8px 20px',
                },
                containedPrimary: {
                    '&:hover': {
                        boxShadow: '0 4px 12px rgba(255, 77, 0, 0.3)',
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02)',
                },
            },
        },
        MuiDrawer: {
            styleOverrides: {
                paper: {
                    borderRight: '1px solid rgba(0, 0, 0, 0.05)',
                },
            },
        },
    },
});

export default theme;
