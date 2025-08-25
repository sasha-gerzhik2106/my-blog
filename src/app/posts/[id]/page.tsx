'use client';

import { useParams } from 'next/navigation';
import { Container, Typography, Box, CircularProgress } from '@mui/material';

export default function PostDetailPage() {
  const params = useParams();
  const postId = params.id as string;

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" component="h1" gutterBottom>
        Деталі поста
      </Typography>
      <Box>
        <Typography variant="body1">ID поста: {postId}</Typography>
        {/* Здесь будет контент поста */}
      </Box>
    </Container>
  );
}