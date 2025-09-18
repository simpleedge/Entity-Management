import { useState } from 'react';
import { Route, Routes, Link, Navigate } from 'react-router-dom';
import {
	AppBar, Box, Drawer, IconButton, List, ListItemButton,
	ListItemText, Toolbar, Typography, Divider, Tooltip, Switch
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Dashboard from './pages/Dashboard';
import Placeholder from './pages/Placeholder';

const drawerWidth = 280;

const nav = [
	{ label: 'Dashboard', path: '/' },
	{ label: 'Master Files', path: '/master-files' },
	{ label: 'Entities', path: '/entities' },
	{ label: 'Compliance', path: '/compliance' },
	{ label: 'General', path: '/general' },
	{ label: 'Global Change', path: '/global-change' },
	{ label: 'Reporting', path: '/reporting' },
];

type AppProps = { mode: 'light' | 'dark'; setMode: (m: 'light' | 'dark') => void };

export default function App({ mode, setMode }: AppProps) {
	const [open, setOpen] = useState(true);
	return (
		<Box sx={{ display: 'flex' }}>
			<AppBar color="default" elevation={0} position="fixed" sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}>
				<Toolbar>
					<IconButton edge="start" color="inherit" onClick={() => setOpen(!open)} sx={{ mr: 2 }}>
						<MenuIcon />
					</IconButton>
					<Typography variant="h6" sx={{ flexGrow: 1 }}>Entity Management</Typography>
					<Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
						<Switch
							checked={mode === 'dark'}
							onChange={() => setMode(mode === 'light' ? 'dark' : 'light')}
						/>
					</Tooltip>
				</Toolbar>
			</AppBar>

			<Drawer variant="persistent" open={open}
				sx={{
					width: drawerWidth,
					flexShrink: 0,
					'& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
				}}>
				<Toolbar />
				<Divider />
				<List>
					{nav.map(item => (
						<ListItemButton key={item.path} component={Link} to={item.path}>
							<ListItemText primary={item.label} />
						</ListItemButton>
					))}
				</List>
			</Drawer>

			<Box component="main" sx={{ flexGrow: 1, p: 3 }}>
				<Toolbar />
				<Routes>
					<Route path="/" element={<Dashboard />} />
					{nav.filter(n => n.path !== '/').map(n => (
						<Route key={n.path} path={n.path} element={<Placeholder title={n.label} />} />
					))}
					<Route path="*" element={<Navigate to="/" replace />} />
				</Routes>
			</Box>
		</Box>
	);
}