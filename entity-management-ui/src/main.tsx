import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { useMemo, useState } from 'react';
import App from './App';
import { buildTheme } from './theme/theme';

const Root = () => {
	const [mode, setMode] = useState<'light' | 'dark'>('light');
	const theme = useMemo(() => buildTheme(mode), [mode]);
	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<BrowserRouter>
				<App mode={mode} setMode={setMode} />
			</BrowserRouter>
		</ThemeProvider>
	);
};

ReactDOM.createRoot(document.getElementById('root')!).render(<Root />);