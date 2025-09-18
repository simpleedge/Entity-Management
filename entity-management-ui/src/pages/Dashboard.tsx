import { Box, Grid2 as Grid, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import FeatureCard from '../components/FeatureCard';

const sections: { title: string; basePath: string; features: string[] }[] = [
	{
		title: 'Master Files',
		basePath: '/master-files',
		features: [
			'General Info','Addresses','Contacts','Relations','Alerts','Status',
			'Safe Custody Register','Compliance Register','File Archives','Master file Creation'
		],
	},
	{
		title: 'Entities',
		basePath: '/entities',
		features: [
			'Entity Info','Relations','Statutory Information','M/A Dates','Statutory Officers',
			'Business Registration','Foreign Registration','Bank Account & Signatories','Charges','Owners & Controllers',
			'Filings','Meetings','Reviews','Fixed Assets','Securities','Open Items','Accounts Information','AGM','Annual Return','Name Change',
			'Share Capital','Transactions','Shareholders','Ownership Chart','Incorporation','AI Ingestion'
		],
	},
	{
		title: 'Compliance',
		basePath: '/compliance',
		features: ['Identity Registers','Identity Details','KYC/CDD','KYC Integration'],
	},
	{
		title: 'General',
		basePath: '/general',
		features: ['ToDo List','Dashboard','Task Management','Change Approval','File Review','Address Card Management','Open API'],
	},
	{
		title: 'Global Change',
		basePath: '/global-change',
		features: ['Global Change of Addresses','Global Change of Directors','Global Change of Bank Signatory'],
	},
	{
		title: 'Reporting',
		basePath: '/reporting',
		features: ['Registers','Statutory Forms','Word Reports','Excel Report','Event-linked Forms','Form Generation'],
	},
];

export default function Dashboard() {
	const navigate = useNavigate();
	return (
		<Box sx={{ display: 'grid', gap: 4 }}>
			{sections.map(section => (
				<Box key={section.title}>
					<Typography variant="h6" sx={{ mb: 2 }}>{section.title}</Typography>
					<Grid container spacing={2}>
						{section.features.map(f => (
							<Grid key={f} xs={12} sm={6} md={4} lg={3} xl={2}>
								<FeatureCard
									title={f}
									onClick={() => navigate(section.basePath, { state: { feature: f } })}
								/>
							</Grid>
						))}
					</Grid>
				</Box>
			))}
		</Box>
	);
}