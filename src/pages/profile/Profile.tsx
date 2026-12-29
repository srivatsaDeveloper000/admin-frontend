import { Avatar, Box, Paper, Typography } from '@mui/material';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import PageLayout from '../../componnets/layouts/PageLayout';

function Profile() {
    return (
        <PageLayout>
                    <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 2 }}>
                        Profile
                    </Typography>
                    <Paper
                        className="card"
                        elevation={0}
                        sx={{
                            maxWidth: 720,
                            p: { xs: 2, sm: 3 },
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2,
                            color: 'var(--text-color)',
                        }}
                    >
                        <Avatar sx={{ width: 64, height: 64 }}>
                            <AccountCircleOutlinedIcon sx={{ width: 64, height: 64 }} />
                        </Avatar>
                        <Box>
                            <Typography variant="h6">Account details</Typography>
                            <Typography color="text.secondary">
                                Profile information is not available for the current session.
                            </Typography>
                        </Box>
                    </Paper>
        </PageLayout>
    );
}

export default Profile;
