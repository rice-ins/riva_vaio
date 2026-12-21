import { createTheme } from '@mui/material/styles';
import { COLOR } from './color';
import {
  BREAKPOINTS,
  BUTTON_RADIUS,
  FONT_FAMILY,
  HEADING_FONT_FAMILY,
} from './config';

const theme = createTheme({
  breakpoints: {
    values: {
      xs: BREAKPOINTS.XS,
      mxs: BREAKPOINTS.MXS,
      sm: BREAKPOINTS.SM,
      smx: BREAKPOINTS.SMX,
      smd: BREAKPOINTS.SMD,
      md: BREAKPOINTS.MD,
      lg: BREAKPOINTS.LG,
      mlg: BREAKPOINTS.MLG,
      cmlg: BREAKPOINTS.CMLG,
      xl: BREAKPOINTS.XL,
      xxl: BREAKPOINTS.XXL,
    },
  },
  palette: {
    mode: 'light',
    primary: {
      main: COLOR.primary,
      contrastText: COLOR.text,
    },
    secondary: {
      main: COLOR.secondary,
      contrastText: COLOR.white,
    },
    error: {
      main: COLOR.error,
    },
    warning: {
      main: COLOR.warning,
    },
    success: {
      main: COLOR.success,
    },
    info: {
      main: COLOR.info,
    },
    white: {
      main: COLOR.white,
    },
    text: {
      primary: COLOR.text,
      secondary: COLOR.textSecondary,
    },
    background: {
      default: COLOR.background,
      paper: COLOR.white,
    },
    divider: COLOR.border,
  },
  shape: {
    borderRadius: 10,
  },
  typography: {
    fontFamily: FONT_FAMILY,
    h1: { fontFamily: HEADING_FONT_FAMILY },
    h2: { fontFamily: HEADING_FONT_FAMILY },
    h3: { fontFamily: HEADING_FONT_FAMILY },
    h4: { fontFamily: HEADING_FONT_FAMILY },
    h5: { fontFamily: HEADING_FONT_FAMILY },
    h6: { fontFamily: HEADING_FONT_FAMILY },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          boxShadow: 'none',
          padding: '10px 22px',
          color: COLOR.text,
          textTransform: 'none',
          borderRadius: BUTTON_RADIUS,
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: COLOR.link,
        },
      },
    },
  },
});

export default theme;
