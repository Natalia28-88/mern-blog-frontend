import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Grid from '@mui/material/Grid';

import { Post } from '../components/Post';
import { TagsBlock } from '../components/TagsBlock';
import { CommentsBlock } from '../components/CommentsBlock';
import { fetchPopularPosts, fetchPosts, fetchTags } from '../redux/slices/postsSlice';
import { fetchRecentComments } from '../redux/slices/commentsSlice';

import { Link, useLocation } from 'react-router-dom';

export const Home = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { posts, popular, tags } = useSelector((state) => state.posts);
  const userData = useSelector((state) => state.auth.data);
  const { recentComments } = useSelector((state) => state.comments);

  const isTagsLoading = tags.status === 'loading';
  const isPopular = location.pathname === '/posts/popular';
  const itemsToRender = isPopular ? popular.items : posts.items;
  const loading = isPopular ? popular.status === 'loading' : posts.status === 'loading';

  React.useEffect(() => {
    if (isPopular) {
      dispatch(fetchPopularPosts());
    } else {
      dispatch(fetchPosts());
    }
    dispatch(fetchTags());
    dispatch(fetchRecentComments());
  }, [dispatch, isPopular]);

  return (
    <>
      <Tabs style={{ marginBottom: 15 }} value={isPopular ? 1 : 0} aria-label="basic tabs example">
        <Link to="/">
          <Tab label="Новые" />
        </Link>
        <Link to="/posts/popular">
          <Tab label="Популярные" />
        </Link>
      </Tabs>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          {(loading ? [...Array(5)] : itemsToRender).map((obj, index) =>
            loading ? (
              <Post key={index} isLoading={true} />
            ) : (
              <Post
                id={obj._id}
                title={obj.title}
                imageUrl={obj.imageUrl}
                user={obj.user}
                createdAt={obj.createdAt}
                viewsCount={obj.viewsCount}
                commentsCount={obj.commentsCount}
                tags={obj.tags}
                isEditable={userData?._id === obj.user._id}
              />
            ),
          )}
        </Grid>

        <Grid item xs={12} md={4}>
          <TagsBlock items={tags.items} isLoading={isTagsLoading} />
          <CommentsBlock
            items={recentComments.items}
            isLoading={recentComments.status === 'loading'}
            isFullPost={false}
          />
        </Grid>
      </Grid>
    </>
  );
};
