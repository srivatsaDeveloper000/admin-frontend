import { Box, Typography } from '@mui/material';
import PageLayout from '../../componnets/layouts/PageLayout';
import { DataGrid } from '@mui/x-data-grid';

function LogMaster() {
    return (
        <PageLayout>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                Log master
            </Typography>

            <Box sx={{ mt: 2 }}>
                <DataGrid
                    showToolbar
                    rows={[]}
                    columns={[]}
                    sx={{ minHeight: 500, maxHeight: '100%' }}
                />
            </Box>
        </PageLayout>
    )
}

export default LogMaster
