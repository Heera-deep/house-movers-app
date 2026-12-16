import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0B4B27',
      dark: '#083A1E',
      light: '#0F5B2E',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#00E05A',
      dark: '#00C44E',
      light: '#29ED78',
      contrastText: '#082916',
    },
    background: {
      default: '#FFFFFF',
      paper: '#F3F4F4',
    },
    text: {
      primary: '#111613',
      secondary: '#4D5852',
    },
  },
  typography: {
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    h1: {
      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      fontWeight: 800,
      letterSpacing: '-0.025em',
    },
    h2: {
      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      fontWeight: 800,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      fontWeight: 700,
      letterSpacing: '-0.015em',
    },
    h4: {
      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      fontWeight: 700,
    },
    button: {
      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      fontWeight: 700,
      textTransform: 'none',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.65,
    },
  },
  shape: {
    borderRadius: 20,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 9999,
          minHeight: 46,
          paddingInline: 24,
          fontWeight: 700,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        fullWidth: true,
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundColor: '#FFFFFF',
          minHeight: 48,
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#D6DDD8',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#0B4B27',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#0B4B27',
            borderWidth: 2,
          },
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          borderRadius: '20px !important',
          backgroundColor: '#FFFFFF',
          border: '1px solid #E2E6E3',
          boxShadow: 'none',
          marginBottom: 14,
          overflow: 'hidden',
          '&::before': {
            display: 'none',
          },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#083A1E',
          color: '#FFFFFF',
        },
      },
    },
  },
});
