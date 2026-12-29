import {
    Avatar,
    Box,
    Divider,
    IconButton,
    InputBase,
    Tooltip,
    Typography,
} from '@mui/material';
import PieChartOutlineIcon from '@mui/icons-material/PieChartOutlined';
import FolderOutlinedIcon from '@mui/icons-material/FolderOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlineOutlined';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import SearchIcon from '@mui/icons-material/Search';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import HistoryIcon from '@mui/icons-material/History';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import ViewSidebarOutlinedIcon from '@mui/icons-material/ViewSidebarOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined';
import PersonAddAltOutlinedIcon from '@mui/icons-material/PersonAddAltOutlined';
import RadioButtonCheckedOutlinedIcon from '@mui/icons-material/RadioButtonCheckedOutlined';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api services/api';

const navText = { fontSize: 13, color: '#222', whiteSpace: 'nowrap' };
const cardSx = {
    borderRadius: '20px',
    backgroundColor: '#f7f7f8',
    p: { xs: 2, sm: 2.5 },
};

const metrics = [
    { label: 'Views', value: '7,265', change: '+11.01%', color: '#eeefff' },
    { label: 'Visits', value: '3,671', change: '-0.03%', color: '#e7f2ff' },
    { label: 'New Users', value: '156', change: '+15.03%', color: '#eeefff' },
    { label: 'Active Users', value: '2,318', change: '+6.08%', color: '#e7f2ff' },
];

const notifications = [
    { icon: <BugReportOutlinedIcon />, title: 'You fixed a bug.', time: 'Just now', color: '#eeeefe' },
    { icon: <PersonAddAltOutlinedIcon />, title: 'New user registered.', time: '59 minutes ago', color: '#e6f3ff' },
    { icon: <BugReportOutlinedIcon />, title: 'You fixed a bug.', time: '12 hours ago', color: '#eeeefe' },
    { icon: <RadioButtonCheckedOutlinedIcon />, title: 'Andi Lane subscribed to you.', time: 'Today, 11:59 AM', color: '#e6f3ff' },
];

const activities = [
    ['Changed the style.', 'Just now', '#d58caa'],
    ['Released a new version.', '59 minutes ago', '#55aaa1'],
    ['Submitted a bug.', '12 hours ago', '#7f98ba'],
    ['Modified A data in Page X.', 'Today, 11:59 AM', '#a27077'],
    ['Deleted a page in Project X.', 'Feb 2, 2026', '#72aeb0'],
];

const contacts = [
    ['Natali Craig', '#84aaa4'],
    ['Drew Cano', '#bea286'],
    ['Andi Lane', '#7c9ea3'],
    ['Koray Okumus', '#be9a63'],
    ['Kate Morrison', '#858a8e'],
    ['Melody Macy', '#a76c63'],
];

type DashboardDetails = {
    componentData?: {
        components_data?: {
            Total?: number;
            components_counts?: { parent_component?: string; count?: number }[];
        };
        users_data?: {
            Total?: number;
            user_roles_count_data?: { user_role?: string; count?: number }[];
        };
    } | null;
};

function LiveAdminData({ details, error }: { details: DashboardDetails | null; error: string }) {
    const componentData = details?.componentData;
    const componentCounts = componentData?.components_data?.components_counts ?? [];
    const roleCounts = componentData?.users_data?.user_roles_count_data ?? [];

    return (
        <Box sx={{ ...cardSx, mt: 3 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 2 }}>Admin data</Typography>
            {error && <Typography sx={{ color: '#b42318', fontSize: 12, mb: 1.5 }}>{error}</Typography>}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                        <Typography sx={{ fontSize: 13, color: '#777' }}>Total components</Typography>
                        <Typography sx={{ fontSize: 13, fontWeight: 600 }}>{componentData?.components_data?.Total ?? '—'}</Typography>
                    </Box>
                    {componentCounts.map((item, index) => (
                        <Box key={`${item.parent_component}-${index}`} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                            <Typography sx={{ fontSize: 12, minWidth: 100 }}>{item.parent_component || 'Unassigned'}</Typography>
                            <Box sx={{ height: 6, flex: 1, borderRadius: 5, backgroundColor: '#e9e9eb', overflow: 'hidden' }}>
                                <Box sx={{ height: '100%', width: `${Math.min(100, (item.count ?? 0) * 10)}%`, backgroundColor: '#32c6e9', borderRadius: 5 }} />
                            </Box>
                            <Typography sx={{ fontSize: 11, color: '#777' }}>{item.count ?? 0}</Typography>
                        </Box>
                    ))}
                    {componentCounts.length === 0 && !error && <Typography sx={{ fontSize: 12, color: '#999' }}>No component data available.</Typography>}
                </Box>
                <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                        <Typography sx={{ fontSize: 13, color: '#777' }}>Total users</Typography>
                        <Typography sx={{ fontSize: 13, fontWeight: 600 }}>{componentData?.users_data?.Total ?? '—'}</Typography>
                    </Box>
                    {roleCounts.map((item, index) => (
                        <Box key={`${item.user_role}-${index}`} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                            <Typography sx={{ fontSize: 12, minWidth: 100 }}>{item.user_role || 'Unassigned'}</Typography>
                            <Box sx={{ height: 6, flex: 1, borderRadius: 5, backgroundColor: '#e9e9eb', overflow: 'hidden' }}>
                                <Box sx={{ height: '100%', width: `${Math.min(100, (item.count ?? 0) * 10)}%`, backgroundColor: '#70d995', borderRadius: 5 }} />
                            </Box>
                            <Typography sx={{ fontSize: 11, color: '#777' }}>{item.count ?? 0}</Typography>
                        </Box>
                    ))}
                    {roleCounts.length === 0 && !error && <Typography sx={{ fontSize: 12, color: '#999' }}>No user role data available.</Typography>}
                </Box>
            </Box>
        </Box>
    );
}

function NavItem({ icon, label, onClick, active = false }: {
    icon: React.ReactNode;
    label: string;
    onClick?: () => void;
    active?: boolean;
}) {
    return (
        <Box
            onClick={onClick}
            sx={{
                minHeight: 36,
                px: 1.5,
                display: 'flex',
                alignItems: 'center',
                gap: 1.1,
                borderRadius: '11px',
                cursor: onClick ? 'pointer' : 'default',
                backgroundColor: active ? '#f3f3f4' : 'transparent',
                '&:hover': onClick ? { backgroundColor: '#f3f3f4' } : undefined,
            }}
        >
            {icon}
            <Typography sx={navText}>{label}</Typography>
        </Box>
    );
}

function LineChartCard() {
    return (
        <Box sx={{ ...cardSx, minHeight: 330 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2.2, mb: 2.5 }}>
                <Typography sx={{ fontSize: 14, fontWeight: 600 }}>Total Users</Typography>
                <Typography sx={{ fontSize: 14, color: '#999' }}>Total Projects</Typography>
                <Typography sx={{ fontSize: 14, color: '#999' }}>Operating Status</Typography>
                <Divider orientation="vertical" flexItem />
                <Typography sx={{ fontSize: 12 }}>• This year</Typography>
                <Typography sx={{ fontSize: 12 }}>• Last year</Typography>
            </Box>
            <Box sx={{ width: '100%', height: 235 }}>
                <svg viewBox="0 0 650 235" width="100%" height="100%" role="img" aria-label="Total users across the year">
                    <defs>
                        <linearGradient id="users-fill" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="#111" stopOpacity="0.09" />
                            <stop offset="100%" stopColor="#111" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    {[28, 88, 148, 208].map((y, index) => (
                        <g key={y}>
                            <text x="0" y={y + 4} fill="#aaa" fontSize="12">{['30K', '20K', '10K', '0'][index]}</text>
                            <line x1="44" y1={y} x2="640" y2={y} stroke="#ededee" strokeDasharray="3 6" />
                        </g>
                    ))}
                    <path d="M45 145 C70 134 88 125 108 136 S120 185 158 178 S216 159 245 137 S283 132 310 132 S342 43 381 61 S425 30 446 44 S465 97 490 85 S518 65 541 82 S573 115 596 93 S625 77 640 72 L640 208 L45 208 Z" fill="url(#users-fill)" />
                    <path d="M45 145 C70 134 88 125 108 136 S120 185 158 178 S216 159 245 137 S283 132 310 132 S342 43 381 61 S425 30 446 44 S465 97 490 85 S518 65 541 82 S573 115 596 93 S625 77 640 72" fill="none" stroke="#151515" strokeWidth="1.3" />
                    <path d="M45 185 L92 126 L145 132 L193 139 L245 92 L275 72 L310 168 L381 177 L426 111 L468 129 L507 58 L562 42 L603 40 L640 8" fill="none" stroke="#8dbbff" strokeWidth="1.2" strokeDasharray="2 5" strokeLinecap="round" />
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map((month, i) => (
                        <text key={month} x={75 + i * 82} y="230" textAnchor="middle" fill="#999" fontSize="12">{month}</text>
                    ))}
                </svg>
            </Box>
        </Box>
    );
}

function TrafficCard() {
    const sources = [['Google', 23], ['YouTube', 42], ['Instagram', 21], ['Pinterest', 55], ['Facebook', 17], ['Twitter', 29]] as const;
    return (
        <Box sx={{ ...cardSx, minHeight: 330 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 2.2 }}>Traffic by Website</Typography>
            {sources.map(([source, width]) => (
                <Box key={source} sx={{ display: 'grid', gridTemplateColumns: '1fr 84px', alignItems: 'center', minHeight: 42 }}>
                    <Typography sx={{ fontSize: 12 }}>{source}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Box sx={{ height: 2.5, width: `${width}%`, backgroundColor: '#171717', borderRadius: 2 }} />
                        <Box sx={{ height: 2.5, width: '25%', backgroundColor: '#aaa', borderRadius: 2 }} />
                        <Box sx={{ height: 2.5, width: '25%', backgroundColor: '#ddd', borderRadius: 2 }} />
                    </Box>
                </Box>
            ))}
        </Box>
    );
}

function DeviceCard() {
    const data = [
        ['Linux', 82, '#a2bce6'], ['Mac', 145, '#64dece'], ['iOS', 105, '#050505'],
        ['Windows', 150, '#30c5ed'], ['Android', 62, '#b494e7'], ['Other', 124, '#6bd88a'],
    ] as const;
    return (
        <Box sx={{ ...cardSx, minHeight: 280 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 2 }}>Traffic by Device</Typography>
            <Box sx={{ height: 205, display: 'flex', alignItems: 'end', gap: { xs: 1.2, sm: 2.5 }, pl: 1 }}>
                <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: '#aaa', fontSize: 11, pb: 3.5 }}>
                    <span>30K</span><span>20K</span><span>10K</span><span>0</span>
                </Box>
                {data.map(([label, height, color]) => (
                    <Box key={label} sx={{ flex: 1, minWidth: 20, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'end', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ width: 'min(30px, 75%)', height, maxHeight: '80%', backgroundColor: color, borderRadius: '8px 8px 7px 7px' }} />
                        <Typography sx={{ fontSize: 11, color: '#999', whiteSpace: 'nowrap' }}>{label}</Typography>
                    </Box>
                ))}
            </Box>
        </Box>
    );
}

function LocationCard() {
    const regions = [['United States', '52.1%'], ['Canada', '22.8%'], ['Mexico', '13.9%'], ['Other', '11.2%']] as const;
    return (
        <Box sx={{ ...cardSx, minHeight: 280 }}>
            <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 2 }}>Traffic by Location</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: 2, height: 205 }}>
                <Box sx={{ width: 132, height: 132, borderRadius: '50%', background: 'conic-gradient(#050505 0 52%, #35c8ef 52% 75%, #68d988 75% 88%, #9cb8e5 88% 96%, #d2d8e5 96% 100%)', position: 'relative', flexShrink: 0, '&::after': { content: '""', position: 'absolute', inset: 30, backgroundColor: '#f7f7f8', borderRadius: '50%' } }} />
                <Box sx={{ flex: 1, minWidth: 130 }}>
                    {regions.map(([name, value]) => (
                        <Box key={name} sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, mb: 1.2 }}>
                            <Typography sx={{ fontSize: 11, whiteSpace: 'nowrap' }}>• {name}</Typography>
                            <Typography sx={{ fontSize: 11 }}>{value}</Typography>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
}

function RightRail() {
    return (
        <Box component="aside" sx={{ width: 280, flexShrink: 0, borderLeft: '1px solid #eee', px: 2.5, py: 2.5, display: { xs: 'none', lg: 'block' } }}>
            <Typography sx={{ fontSize: 14, fontWeight: 500, mb: 1.5 }}>Notifications</Typography>
            {notifications.map((item, index) => (
                <Box key={`${item.title}-${index}`} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.2, py: 0.9 }}>
                    <Avatar variant="rounded" sx={{ width: 25, height: 25, backgroundColor: item.color, color: '#111' }}>{item.icon}</Avatar>
                    <Box>
                        <Typography sx={{ fontSize: 13, lineHeight: 1.3 }}>{item.title}</Typography>
                        <Typography sx={{ fontSize: 11, color: '#999' }}>{item.time}</Typography>
                    </Box>
                </Box>
            ))}
            <Typography sx={{ fontSize: 14, fontWeight: 500, mt: 2.5, mb: 1 }}>Activities</Typography>
            {activities.map(([title, time, color]) => (
                <Box key={title} sx={{ position: 'relative', display: 'flex', gap: 1.2, minHeight: 48, '&:not(:last-child)::after': { content: '""', position: 'absolute', top: 31, left: 12, height: 18, borderLeft: '1px solid #e2e2e2' } }}>
                    <Avatar sx={{ width: 25, height: 25, backgroundColor: color, fontSize: 10 }}>{title[0]}</Avatar>
                    <Box>
                        <Typography sx={{ fontSize: 13, lineHeight: 1.3 }}>{title}</Typography>
                        <Typography sx={{ fontSize: 11, color: '#999' }}>{time}</Typography>
                    </Box>
                </Box>
            ))}
            <Typography sx={{ fontSize: 14, fontWeight: 500, mt: 1.5, mb: 1 }}>Contacts</Typography>
            {contacts.map(([name, color]) => (
                <Box key={name} sx={{ display: 'flex', alignItems: 'center', gap: 1.2, py: 0.7 }}>
                    <Avatar sx={{ width: 25, height: 25, backgroundColor: color, fontSize: 10 }}>{name.split(' ').map(part => part[0]).join('')}</Avatar>
                    <Typography sx={{ fontSize: 13 }}>{name}</Typography>
                </Box>
            ))}
        </Box>
    );
}

function Dashboard() {
    const navigate = useNavigate();
    const [details, setDetails] = useState<DashboardDetails | null>(null);
    const [dataError, setDataError] = useState('');

    useEffect(() => {
        let active = true;
        api.get('/dashboard_details')
            .then((response) => {
                if (active) setDetails(response as unknown as DashboardDetails);
            })
            .catch((error: unknown) => {
                if (active) setDataError(error instanceof Error ? error.message : 'Could not load dashboard data.');
            });
        return () => { active = false; };
    }, []);

    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', backgroundColor: '#fff', color: '#171717', fontFamily: 'Arial, sans-serif' }}>
            <Box component="aside" sx={{ width: 212, flexShrink: 0, borderRight: '1px solid #eee', px: 2, py: 2, display: { xs: 'none', md: 'block' } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5, px: 1 }}>
                    <Avatar sx={{ width: 25, height: 25, bgcolor: '#e6edf8', color: '#222', fontSize: 11 }}>B</Avatar>
                    <Typography sx={{ fontSize: 14 }}>ByeWind</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2.4, px: 1, mb: 1.5 }}>
                    <Typography sx={{ fontSize: 12, color: '#999' }}>Favorites</Typography>
                    <Typography sx={{ fontSize: 12, color: '#ccc' }}>Recently</Typography>
                </Box>
                <NavItem icon={<Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#cfcfcf' }} />} label="Overview" />
                <NavItem icon={<Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#cfcfcf' }} />} label="Projects" />
                <Typography sx={{ fontSize: 13, color: '#999', px: 1.5, mt: 2, mb: 0.5 }}>Dashboards</Typography>
                <NavItem icon={<PieChartOutlineIcon sx={{ fontSize: 18 }} />} label="Overview" active />
                <NavItem icon={<BadgeOutlinedIcon sx={{ fontSize: 18 }} />} label="eCommerce" />
                <NavItem icon={<FolderOutlinedIcon sx={{ fontSize: 18 }} />} label="Projects" />
                <Typography sx={{ fontSize: 13, color: '#999', px: 1.5, mt: 2, mb: 0.5 }}>Pages</Typography>
                <NavItem icon={<PersonOutlineIcon sx={{ fontSize: 18 }} />} label="User Profile" />
                <Box sx={{ pl: 5.5 }}>
                    {['Overview', 'Projects', 'Campaigns', 'Documents', 'Followers'].map((label) => (
                        <Box key={label} sx={{ height: 40, display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => label === 'Overview' && navigate('/profile')}>
                            <Typography sx={navText}>{label}</Typography>
                        </Box>
                    ))}
                </Box>
                <NavItem icon={<BadgeOutlinedIcon sx={{ fontSize: 18 }} />} label="Account" />
                <NavItem icon={<GroupsOutlinedIcon sx={{ fontSize: 18 }} />} label="Corporate" />
                <NavItem icon={<ArticleOutlinedIcon sx={{ fontSize: 18 }} />} label="Blog" />
                <NavItem icon={<ShareOutlinedIcon sx={{ fontSize: 18 }} />} label="Social" />
            </Box>

            <Box component="main" sx={{ minWidth: 0, flex: 1 }}>
                <Box sx={{ height: 68, px: { xs: 2, lg: 3 }, borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2 } }}>
                    <Tooltip title="Toggle navigation"><IconButton size="small"><ViewSidebarOutlinedIcon sx={{ fontSize: 18 }} /></IconButton></Tooltip>
                    <IconButton size="small"><StarBorderIcon sx={{ fontSize: 18 }} /></IconButton>
                    <Typography sx={{ display: { xs: 'none', sm: 'block' }, fontSize: 12, color: '#999' }}>Dashboards</Typography>
                    <Typography sx={{ display: { xs: 'none', sm: 'block' }, fontSize: 12, color: '#ccc' }}>/</Typography>
                    <Typography sx={{ display: { xs: 'none', sm: 'block' }, fontSize: 12 }}>Default</Typography>
                    <Box sx={{ flex: 1 }} />
                    <Box sx={{ width: { xs: 130, sm: 160 }, height: 30, px: 1, display: 'flex', alignItems: 'center', gap: 0.5, borderRadius: 8, backgroundColor: '#f6f6f7', color: '#aaa' }}>
                        <SearchIcon sx={{ fontSize: 17 }} />
                        <InputBase placeholder="Search" sx={{ minWidth: 0, flex: 1, fontSize: 13 }} />
                        <Typography sx={{ fontSize: 10, color: '#bbb' }}>⌘K</Typography>
                    </Box>
                    <Tooltip title="Theme"><IconButton size="small"><LightModeOutlinedIcon sx={{ fontSize: 18 }} /></IconButton></Tooltip>
                    <Tooltip title="History"><IconButton size="small"><HistoryIcon sx={{ fontSize: 18 }} /></IconButton></Tooltip>
                    <Tooltip title="Notifications"><IconButton size="small"><NotificationsNoneOutlinedIcon sx={{ fontSize: 18 }} /></IconButton></Tooltip>
                    <Tooltip title="Profile"><IconButton size="small" onClick={() => navigate('/profile')}><AccountCircleOutlinedIcon sx={{ fontSize: 18 }} /></IconButton></Tooltip>
                </Box>
                <Box sx={{ px: { xs: 2, sm: 3, lg: 3.5 }, py: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.2 }}>
                        <Typography sx={{ fontSize: 14, fontWeight: 600 }}>Overview</Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer' }}>
                            <Typography sx={{ fontSize: 12 }}>Today</Typography><ExpandMoreIcon sx={{ color: '#999', fontSize: 17 }} />
                        </Box>
                    </Box>
                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: { xs: 1.2, sm: 2 }, mb: 3, '@media (max-width: 700px)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' } }}>
                        {metrics.map((metric) => (
                            <Box key={metric.label} sx={{ minHeight: 112, borderRadius: '20px', backgroundColor: metric.color, px: { xs: 1.5, sm: 2.5 }, py: 2.2 }}>
                                <Typography sx={{ fontSize: 13, mb: 1 }}>{metric.label}</Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                                    <Typography sx={{ fontSize: { xs: 22, sm: 26 }, lineHeight: 1, fontWeight: 600, letterSpacing: 1 }}>{metric.value}</Typography>
                                    <Typography sx={{ fontSize: 11 }}>{metric.change}</Typography>
                                    <TrendingUpIcon sx={{ fontSize: 14 }} />
                                </Box>
                            </Box>
                        ))}
                    </Box>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 2fr) minmax(190px, .62fr)' }, gap: 3, mb: 3 }}>
                        <LineChartCard />
                        <TrafficCard />
                    </Box>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 3, mb: 3 }}>
                        <DeviceCard />
                        <LocationCard />
                    </Box>
                    <Box sx={{ ...cardSx, minHeight: 250 }}>
                        <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 2 }}>Marketing &amp; SEO</Typography>
                        <Box sx={{ height: 160, display: 'flex', alignItems: 'end', gap: 2, px: 2 }}>
                            {[78, 120, 96, 142, 112, 156, 132, 165, 118, 148, 170].map((height, index) => (
                                <Box key={index} sx={{ flex: 1, height: '100%', display: 'flex', alignItems: 'end' }}>
                                    <Box sx={{ width: '100%', height, maxHeight: '100%', borderRadius: '7px 7px 0 0', backgroundColor: index % 3 === 0 ? '#33c6ed' : '#c5d9f3' }} />
                                </Box>
                            ))}
                        </Box>
                    </Box>
                    <LiveAdminData details={details} error={dataError} />
                </Box>
            </Box>
            <RightRail />
        </Box>
    );
}

export default Dashboard;
