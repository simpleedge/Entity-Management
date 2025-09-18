import { Card, CardActionArea, CardContent, Typography } from '@mui/material';

type Props = { title: string; onClick?: () => void; subtitle?: string };

export default function FeatureCard({ title, subtitle, onClick }: Props) {
	return (
		<Card variant="outlined" sx={{
			'&:hover': { transform: 'translateY(-2px)', boxShadow: 3 }
		}}>
			<CardActionArea onClick={onClick}>
				<CardContent>
					<Typography variant="subtitle1" fontWeight={600}>{title}</Typography>
					{subtitle && <Typography variant="body2" color="text.secondary">{subtitle}</Typography>}
				</CardContent>
			</CardActionArea>
		</Card>
	);
}