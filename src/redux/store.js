import { configureStore } from '@reduxjs/toolkit';
import { authReducer, commentsReducer, postsReducer } from './slices';

const store = configureStore({
  reducer: { posts: postsReducer, auth: authReducer, comments: commentsReducer },
});

export default store;
