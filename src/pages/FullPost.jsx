import React from 'react';
import { useLocation, useParams } from 'react-router-dom';

import { Post } from '../components/Post';
import { AddComment } from '../components/AddComment';
import { CommentsBlock } from '../components/CommentsBlock';
import axios from '../axios';
import ReactMarkdown from 'react-markdown';
import { useSelector } from 'react-redux';
import { Element, scroller } from 'react-scroll';
import { Box } from '@mui/material';

export const FullPost = () => {
  const isAuth = useSelector((state) => Boolean(state.auth.data));
  const [data, setData] = React.useState();
  const [comments, setComments] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [commentsLoading, setCommentsLoading] = React.useState(true);
  const { id } = useParams();

  React.useEffect(() => {
    axios
      .get(`/posts/${id}`)
      .then((res) => {
        setData(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.warn(err);
        alert('Ошибка при получении статьи');
      });
  }, [id]);

  React.useEffect(() => {
    axios
      .get(`/comments?post=${id}`)
      .then((res) => {
        setComments(res.data);
        setCommentsLoading(false);
      })
      .catch((err) => {
        console.warn(err);
        alert('Ошибка при получении комментариев');
      });
  }, [id]);

  const location = useLocation();

  React.useEffect(() => {
    if (location.hash === '#comments') {
      // scrollIntoView с небольшой задержкой после загрузки комментариев
      const timeout = setTimeout(() => {
        scroller.scrollTo('comments', {
          duration: 500,
          delay: 0,
          smooth: 'easeInOutQuart',
          offset: -100,
        });
      }, 300);

      return () => clearTimeout(timeout);
    }
  }, [location.hash, commentsLoading]);

  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    const commentId = params.get('commentId');

    if (commentId) {
      const timeout = setTimeout(() => {
        scroller.scrollTo(`comment-${commentId}`, {
          duration: 600,
          delay: 0,
          smooth: 'easeInOutQuart',
          offset: -100,
        });
      }, 300);

      return () => clearTimeout(timeout);
    }
  }, [location.search, comments]);

  const handleRemoveComment = async (commentId) => {
    if (!window.confirm('Вы действительно хотите удалить комментарий?')) return;

    try {
      await axios.delete(`/comments/${commentId}`);
      setComments((prev) => prev.filter((c) => c._id !== commentId));
    } catch (err) {
      console.warn(err);
      alert('Не удалось удалить комментарий');
    }
  };

  const handleToggleLike = async (commentId) => {
    try {
      const { data } = await axios.patch(`/comments/${commentId}/like`);
      setComments((prev) => prev.map((c) => (c._id === data._id ? data : c)));
    } catch (err) {
      console.warn(err);
    }
  };

  const handleEditComment = async (updatedComment) => {
    try {
      const { data } = await axios.patch(`/comments/${updatedComment._id}`, {
        text: updatedComment.text,
      });

      setComments((prev) => prev.map((c) => (c._id === data._id ? data : c)));
    } catch (err) {
      console.warn(err);
      alert('Ошибка при редактировании комментария');
    }
  };
  const handleAddComment = (newComment) => {
    setComments((prev) => [newComment, ...prev]); // добавляем в начало
  };

  if (isLoading || !data) {
    return <Post isLoading={true} isFullPost />;
  }

  return (
    <Box sx={{ px: { xs: 1, sm: 2, md: 0 } }}>
      <Post
        id={data._id}
        title={data.title}
        imageUrl={data.imageUrl}
        user={data.user}
        createdAt={data.createdAt}
        viewsCount={data.viewsCount}
        commentsCount={data.commentsCount}
        tags={data.tags}
        isFullPost
      >
        <ReactMarkdown>{data.text}</ReactMarkdown>
      </Post>

      <Element name="comments">
        <CommentsBlock
          items={comments}
          isLoading={commentsLoading}
          isFullPost
          isEditable={isAuth}
          onClickRemove={handleRemoveComment}
          handleToggleLike={handleToggleLike}
          onEditComment={handleEditComment}
        >
          {isAuth && <AddComment postId={id} onAddComment={handleAddComment} />}
        </CommentsBlock>
      </Element>
    </Box>
  );
};
