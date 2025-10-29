import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../axios';
import { getGuestToken } from '../../utils/token';

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async (_, thunkAPI) => {
  const state = thunkAPI.getState();
  const userId = state.auth.data?._id;
  const jwtToken = state.auth.token;

  const headers = {};

  if (userId && jwtToken) {
    headers['Authorization'] = `Bearer ${jwtToken}`;
  } else {
    headers['x-guest-token'] = getGuestToken();
  }

  const { data } = await axios.get('/posts');
  return data;
});

export const fetchPopularPosts = createAsyncThunk(
  'posts/fetchPopularPosts',
  async (_, thunkAPI) => {
    const state = thunkAPI.getState();
    const userId = state.auth.data?._id;
    const jwtToken = state.auth.token;

    const headers = {};

    if (userId && jwtToken) {
      headers['Authorization'] = `Bearer ${jwtToken}`;
    } else {
      headers['x-guest-token'] = getGuestToken();
    }

    const { data } = await axios.get('/posts/popular');
    return data;
  },
);

export const fetchTags = createAsyncThunk('posts/fetchTags', async () => {
  const { data } = await axios.get('/tags');
  return data;
});

export const fetchRemovePost = createAsyncThunk('posts/fetchRemovePost', async (id) => {
  const { data } = await axios.delete(`/posts/${id}`);
  return data;
});

const initialState = {
  posts: {
    items: [],
    filteredItems: [],
    status: 'loading',
  },
  popular: {
    items: [],
    filteredItems: [],
    status: 'loading',
  },
  tags: {
    items: [],
    status: 'loading',
  },
  // activeTag: null,
};

export const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    // filterPostsByTag(state, action) {
    //   const tag = action.payload;
    //   state.activeTag = tag;
    //   if (!tag) {
    //     state.posts.filteredItems = state.posts.items;
    //   } else {
    //     state.posts.filteredItems = state.posts.items.filter((post) => post.tags.includes(tag));
    //   }
    // },
    // clearTagFilter(state) {
    //   state.activeTag = null;
    //   state.posts.filteredItems = state.posts.items;
    // },
  },
  extraReducers: (builder) => {
    builder

      //Получение статей
      .addCase(fetchPosts.pending, (state) => {
        state.posts.items = [];
        state.posts.filteredItems = [];
        state.posts.status = 'loading';
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.posts.items = action.payload;
        state.posts.filteredItems = action.payload;
        state.posts.status = 'success';
      })
      .addCase(fetchPosts.rejected, (state) => {
        state.posts.items = [];
        state.posts.filteredItems = [];
        state.posts.status = 'error';
      })

      //Получение популярных статей
      .addCase(fetchPopularPosts.pending, (state) => {
        state.popular.items = [];
        state.popular.filteredItems = [];
        state.popular.status = 'loading';
      })
      .addCase(fetchPopularPosts.fulfilled, (state, action) => {
        state.popular.items = action.payload;
        state.popular.filteredItems = action.payload;
        state.popular.status = 'success';
      })
      .addCase(fetchPopularPosts.rejected, (state) => {
        state.popular.items = [];
        state.popular.filteredItems = [];
        state.popular.status = 'error';
      })

      //Получение тегов
      .addCase(fetchTags.pending, (state) => {
        state.tags.items = [];
        state.tags.status = 'loading';
      })
      .addCase(fetchTags.fulfilled, (state, action) => {
        state.tags.items = action.payload;
        state.tags.status = 'success';
      })
      .addCase(fetchTags.rejected, (state) => {
        state.tags.items = [];
        state.tags.status = 'error';
      })

      //Удаление статьи
      .addCase(fetchRemovePost.pending, (state, action) => {
        state.posts.items = state.posts.items.filter((obj) => obj._id !== action.meta.arg);
      });
  },
});

// export const selectIsActiveTag = (state) => Boolean(state.posts.activeTag);

// export const { filterPostsByTag, clearTagFilter } = postsSlice.actions;

export const postsReducer = postsSlice.reducer;
