import { createTheme } from '@mui/material/styles';
import type {} from '@mui/x-date-pickers/themeAugmentation';

const heading = (fontSize: string) => ({ fontWeight: 500, fontSize });

const theme = createTheme({
  components: {
    MuiButton: {
      defaultProps: { color: 'inherit' },
      styleOverrides: { root: { textTransform: 'none' } },
      variants: [
        { props: { variant: 'contained', color: 'primary' }, style: { backgroundColor: 'var(--palette-primary-main)' } },
      ],
    },
    MuiTypography: {
      defaultProps: { variantMapping: { subtitle1: 'h3' } },
      styleOverrides: {
        root: {
          '&.MuiTypography-h1': heading('var(--heading-1)'),
          '&.MuiTypography-h2': heading('var(--heading-2)'),
          '&.MuiTypography-h3': heading('var(--heading-3)'),
          '&.MuiTypography-h4': heading('var(--font-size-medium)'),
          '&.MuiTypography-h5': heading('var(--heading-5)'),
          '&.MuiTypography-h6': heading('var(--heading-6)'),
        },
      },
    },
    // DialogTitle and the mobile date picker toolbar render h6/h4 Typography: keep MUI's sizes
    // instead of the page headings above.
    MuiDialogTitle: {
      styleOverrides: { root: { '&.MuiTypography-h6': { fontSize: '1.25rem' } } },
    },
    MuiDatePickerToolbar: {
      styleOverrides: { title: { '&.MuiTypography-h4': { fontWeight: 400, fontSize: '2.125rem' } } },
    },
  },
});

export default theme;
