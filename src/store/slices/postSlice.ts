import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Post, CreatePostData } from '@/types/post';
import { postsApi } from '@/services/postsApi';

interface PostsState {
  posts: Post[];
  loading: boolean;
  error: string | null;
}

const initialState: PostsState = {
  posts: [],
  loading: false,
  error: null,
};

// Async thunks
export const fetchPosts = createAsyncThunk('posts/fetchPosts', postsApi.getPosts);
export const createPost = createAsyncThunk('posts/createPost', postsApi.createPost);
export const updatePost = createAsyncThunk('posts/updatePost', postsApi.updatePost);
export const deletePost = createAsyncThunk('posts/deletePost', postsApi.deletePost);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    searchPosts: (state, action: PayloadAction<string>) => {
     
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch posts';
      })
      // Create post
      .addCase(createPost.fulfilled, (state, action) => {
        state.posts.unshift(action.payload);
      })
      // Delete post
      .addCase(deletePost.fulfilled, (state, action) => {
        state.posts = state.posts.filter(post => post.id !== action.payload);
      });
  },
});

export const { searchPosts } = postsSlice.actions;
export default postsSlice.reducer;