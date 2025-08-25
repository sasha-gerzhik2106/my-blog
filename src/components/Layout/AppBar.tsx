import { AppBar as MuiAppBar, Toolbar, Typography, IconButton, Switch, Badge } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CommentIcon from '@mui/icons-material/Comment';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';

interface AppBarProps {
  darkMode: boolean;
  setDarkMode: (darkMode: boolean) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  showCommentsBadge?: boolean;
}

export default function AppBar({ 
  darkMode, 
  setDarkMode, 
  drawerOpen, 
  setDrawerOpen,
  showCommentsBadge = false 
}: AppBarProps) {
  return (
    <MuiAppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          onClick={() => setDrawerOpen(!drawerOpen)}
          edge="start"
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>
        
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Мій Блог
        </Typography>

        {showCommentsBadge && (
          <IconButton color="inherit" sx={{ mr: 2 }}>
            <Badge badgeContent={4} color="secondary">
              <CommentIcon />
            </Badge>
          </IconButton>
        )}

        <LightModeIcon sx={{ mr: 1 }} />
        <Switch
          checked={darkMode}
          onChange={(e) => setDarkMode(e.target.checked)}
          color="default"
        />
        <DarkModeIcon sx={{ ml: 1 }} />
      </Toolbar>
    </MuiAppBar>
  );
}