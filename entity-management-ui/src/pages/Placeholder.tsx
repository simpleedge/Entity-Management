import { Box, Typography } from '@mui/material';

export default function Placeholder({ title }: { title: string }) {
	return (
		<Box>
			<Typography variant="h5" gutterBottom>{title}</Typography>
			<Typography color="text.secondary">This is a placeholder screen. We will wire specific UIs next.</Typography>
		</Box>
	);
}