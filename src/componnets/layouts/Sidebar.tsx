import { Box, IconButton, Tooltip } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SettingsInputComponentIcon from '@mui/icons-material/SettingsInputComponent';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import { useNavigate } from 'react-router-dom';

function Sidebar() {

    const navigate = useNavigate();

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, pt: 1.5 }}>
            <Tooltip title="Dashboard" placement="right">
                <IconButton aria-label="Dashboard" onClick={() => navigate('/admin')} sx={{ color: 'white', width: 48, height: 48 }}>
                    <DashboardIcon />
                </IconButton>
            </Tooltip>
            <Tooltip title="Add user" placement="right">
                <IconButton aria-label="Add user" onClick={() => navigate('/add_user')} sx={{ color: 'white', width: 48, height: 48 }}>
                    <PersonAddIcon />
                </IconButton>
            </Tooltip>
            <Tooltip title="Components master" placement="right">
                <IconButton aria-label="Components master" onClick={() => navigate('/component_master')} sx={{ color: 'white', width: 48, height: 48 }}>
                    <SettingsInputComponentIcon />
                </IconButton>
            </Tooltip>
            <Tooltip title="Log master" placement="right">
                <IconButton aria-label="Log master" onClick={() => navigate('/log_master')} sx={{ color: 'white', width: 48, height: 48 }}>
                    <ReceiptLongIcon />
                </IconButton>
            </Tooltip>
        </Box>
    )
}

export default Sidebar

