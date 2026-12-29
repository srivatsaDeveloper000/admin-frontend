import { Box } from '@mui/material';
import type { ReactNode } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

function PageLayout({ children }: { children: ReactNode }) {
    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}>
            <Box
                component="aside"
                sx={{
                    width: { xs: 64, sm: 76 },
                    flexShrink: 0,
                    minHeight: '100vh',
                    backgroundColor: '#176b54',
                }}
            >
                <Sidebar />
            </Box>
            <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
                <Header />
                <Box sx={{ p: { xs: 2, sm: 3 } }}>{children}</Box>
            </Box>
        </Box>
    );
}

export default PageLayout;
