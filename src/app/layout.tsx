'use client';

import { Provider } from 'react-redux';
import "./globals.css";
import { store } from '../store';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useState, useMemo } from 'react';
import AppBar from '@/components/Layout/AppBar';
import Drawer from '@/components/Layout/Drawer';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
          primary: {
            main: '#2196f3',
          },
        },
      }),
    [darkMode]
  );

  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <AppBar 
              darkMode={darkMode} 
              setDarkMode={setDarkMode}
              drawerOpen={drawerOpen}
              setDrawerOpen={setDrawerOpen}
            />
            <Drawer 
              open={drawerOpen} 
              setOpen={setDrawerOpen}
            />
            <main style={{ marginTop: '64px', padding: '20px' }}>
              {children}
            </main>
          </ThemeProvider>
        </Provider>
      </body>
    </html>
  );
}

