import React from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../redux/slices/postsSlice';
import { Post } from '../components/Post';

export const PostsByTag = () => {
  const dispatch = useDispatch();
  const { tag } = useParams();
  const { posts } = useSelector((state) => state.posts);
  const userData = useSelector((state) => state.auth.data);

  React.useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const filteredPosts = posts.items.filter((post) => post.tags.includes(tag.trim()));

  return (
    <>
      <h2 style={{ marginBottom: 20 }}>Посты с тегом: {tag}</h2>
      {posts.status === 'loading'
        ? [...Array(5)].map((_, i) => <Post key={i} isLoading={true} />)
        : filteredPosts.map((obj) => (
            <Post
              key={obj._id}
              id={obj._id}
              title={obj.title}
              imageUrl={obj.imageUrl}
              user={obj.user}
              createdAt={obj.createdAt}
              viewsCount={obj.viewsCount}
              commentsCount={3}
              tags={obj.tags}
              isEditable={userData?._id === obj.user._id}
            />
          ))}
    </>
  );
};
