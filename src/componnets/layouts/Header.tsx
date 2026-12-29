import { Box, IconButton, Typography, Tooltip, Menu, MenuItem, ListItemIcon, ListItemText } from '@mui/material';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../Themes/ThemeContext';

function Header() {
    const { theme, toggleTheme } = useTheme();
    const [profileAnchor, setProfileAnchor] = useState<HTMLElement | null>(null);
    const navigate = useNavigate();

    return (
        <Box
            component="header"
            sx={{
                minHeight: 64,
                px: 3,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-color)',
                color: 'var(--text-color)',
            }}
        >
            <Typography
                variant="h6"
                component="div"
                sx={{
                    fontWeight: 700,
                    display: 'inline-block',
                    animation: 'brand-enter 650ms ease-out both',
                    '@keyframes brand-enter': {
                        from: { opacity: 0, transform: 'translateY(-8px)' },
                        to: { opacity: 1, transform: 'translateY(0)' },
                    },
                    '@media (prefers-reduced-motion: reduce)': {
                        animation: 'none',
                    },
                }}
            >
                ILOVE PDF
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Tooltip title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
                    <IconButton
                        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                        onClick={toggleTheme}
                        color="inherit"
                    >
                        {theme === 'light' ? <DarkModeOutlinedIcon /> : <LightModeOutlinedIcon />}
                    </IconButton>
                </Tooltip>
                <Tooltip title="Profile">
                    <IconButton
                        aria-label="Open profile menu"
                        aria-controls={profileAnchor ? 'profile-menu' : undefined}
                        aria-haspopup="true"
                        aria-expanded={profileAnchor ? 'true' : undefined}
                        onClick={(event) => setProfileAnchor(event.currentTarget)}
                        color="inherit"
                    >
                        <AccountCircleOutlinedIcon />
                    </IconButton>
                </Tooltip>
                <Menu
                    id="profile-menu"
                    anchorEl={profileAnchor}
                    open={Boolean(profileAnchor)}
                    onClose={() => setProfileAnchor(null)}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                >
                    <MenuItem onClick={() => { setProfileAnchor(null); navigate('/profile'); }}>
                        <ListItemIcon><AccountCircleIcon fontSize="small" /></ListItemIcon>
                        <ListItemText>Profile</ListItemText>
                    </MenuItem>
                    <MenuItem onClick={() => setProfileAnchor(null)}>
                        <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>
                        <ListItemText>Logout</ListItemText>
                    </MenuItem>
                </Menu>
            </Box>
        </Box>
    );
}

export default Header;
