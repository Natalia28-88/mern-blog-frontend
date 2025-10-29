import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../axios';

export const fetchComments = createAsyncThunk('comments/fetchComments', async () => {
  const { data } = await axios.get('/comments');
  return data;
});

export const fetchPopularComments = createAsyncThunk('comments/fetchPopularComments', async () => {
  const { data } = await axios.get('/comments/popular');
  return data;
});

export const fetchRecentComments = createAsyncThunk('comments/fetchRecentComments', async () => {
  const { data } = await axios.get('/comments/recent');
  return data;
});

export const fetchRemoveComment = createAsyncThunk('comments/fetchRemoveComment', async (id) => {
  const { data } = await axios.delete(`/comments/${id}`);
  return data;
});

export const fetchToggleLike = createAsyncThunk('comments/fetchToggleLike', async (id) => {
  const { data } = await axios.patch(`/comments/${id}/like`);
  return data;
});

const initialState = {
  comments: {
    items: [],
    status: 'loading',
  },
  popularComments: {
    items: [],
    status: 'loading',
  },
  recentComments: {
    items: [],
    status: 'loading',
  },
};

export const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      //все комментарии к статье
      .addCase(fetchComments.pending, (state) => {
        state.comments.items = [];
        state.comments.status = 'loading';
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.comments.items = action.payload;
        state.comments.status = 'success';
      })
      .addCase(fetchComments.rejected, (state) => {
        state.comments.items = [];
        state.comments.status = 'error';
      })

      //все популярные комментарии к статье
      .addCase(fetchPopularComments.pending, (state) => {
        state.popularComments.items = [];
        state.popularComments.status = 'loading';
      })
      .addCase(fetchPopularComments.fulfilled, (state, action) => {
        state.popularComments.items = action.payload;
        state.popularComments.status = 'success';
      })
      .addCase(fetchPopularComments.rejected, (state) => {
        state.popularComments.items = [];
        state.popularComments.status = 'error';
      })

      //все последние комментарии
      .addCase(fetchRecentComments.pending, (state) => {
        state.recentComments.items = [];
        state.recentComments.status = 'loading';
      })
      .addCase(fetchRecentComments.fulfilled, (state, action) => {
        state.recentComments.items = action.payload;
        state.recentComments.status = 'success';
      })
      .addCase(fetchRecentComments.rejected, (state) => {
        state.recentComments.items = [];
        state.recentComments.status = 'error';
      })

      //управление лайками
      .addCase(fetchToggleLike.fulfilled, (state, action) => {
        const updatedComment = action.payload;

        const update = (arr) => {
          const index = arr.findIndex((c) => c._id === updatedComment._id);
          if (index !== -1) arr[index] = updatedComment;
        };

        update(state.comments.items);
        update(state.popularComments.items);
        update(state.recentComments.items);
      })
      // .addCase(fetchToggleLike.fulfilled, (state, action) => {
      //   const updatedComment = action.payload;

      //   state.comments.items = state.comments.items.map((comment) =>
      //     comment._id === updatedComment._id ? updatedComment : comment,
      //   );

      //   state.popularComments.items = state.popularComments.items.map((comment) =>
      //     comment._id === updatedComment._id ? updatedComment : comment,
      //   );

      //   state.recentComments.items = state.recentComments.items.map((comment) =>
      //     comment._id === updatedComment._id ? updatedComment : comment,
      //   );
      // })
      //удаление комментариев
      .addCase(fetchRemoveComment.fulfilled, (state, action) => {
        const id = action.meta.arg;
        state.comments.items = state.comments.items.filter((obj) => obj._id !== id);
        state.popularComments.items = state.popularComments.items.filter((obj) => obj._id !== id);
        state.recentComments.items = state.recentComments.items.filter((obj) => obj._id !== id);
      });
  },
});

export const commentsReducer = commentsSlice.reducer;
