'use client';

import { Container, Box, Typography, Button } from '@mui/material';
import { useRouter } from 'next/navigation';
import PostAddIcon from '@mui/icons-material/PostAdd';
import ListIcon from '@mui/icons-material/List';

export default function HomePage() {
  const router = useRouter();

  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          Мій Блог
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Ласкаво просимо до платформи для управління постами
        </Typography>

        <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', mt: 4 }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<ListIcon />}
            onClick={() => router.push('/posts')}
            sx={{ px: 4, py: 1.5 }}
          >
            Переглянути пости
          </Button>
          <Button
            variant="outlined"
            size="large"
            startIcon={<PostAddIcon />}
            onClick={() => router.push('/posts/create')}
            sx={{ px: 4, py: 1.5 }}
          >
            Додати пост
          </Button>
        </Box>
      </Box>
    </Container>
  );
}