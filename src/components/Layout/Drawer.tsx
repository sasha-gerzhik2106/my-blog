import { Drawer as MuiDrawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import ListIcon from '@mui/icons-material/List';
import PostAddIcon from '@mui/icons-material/PostAdd';
import { useRouter } from 'next/navigation';

interface DrawerProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const drawerWidth = 240;

export default function Drawer({ open, setOpen }: DrawerProps) {
  const router = useRouter();

  const menuItems = [
    { text: 'Головна', icon: <HomeIcon />, path: '/' },
    { text: 'Усі пости', icon: <ListIcon />, path: '/posts' },
    { text: 'Створити пост', icon: <PostAddIcon />, path: '/posts/create' },
  ];

  const handleNavigation = (path: string) => {
    router.push(path);
    setOpen(false);
  };

  return (
    <MuiDrawer
      variant="temporary"
      open={open}
      onClose={() => setOpen(false)}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          marginTop: '64px',
        },
      }}
    >
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton onClick={() => handleNavigation(item.path)}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </MuiDrawer>
  );
}