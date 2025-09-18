import { createTheme } from '@mui/material';

export const buildTheme = (mode: 'light' | 'dark') =>
	createTheme({
		palette: { mode },
		shape: { borderRadius: 10 },
		components: {
			MuiCard: { styleOverrides: { root: { transition: 'all .2s ease' } } },
		},
	});