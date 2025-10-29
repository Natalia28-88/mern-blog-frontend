import React from 'react';
import { useSelector } from 'react-redux';

import TextField from '@mui/material/TextField';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';

import styles from './AddComment.module.scss';
import axios from '../../axios';

export const AddComment = ({
  onAddComment,
  onEditComment,
  initialText = '',
  isEdit = false,
  commentId,
  postId,
}) => {
  const [text, setText] = React.useState(initialText);
  const [isLoading, setIsLoading] = React.useState(false);
  const userData = useSelector((state) => state.auth.data);

  const handleSubmit = async () => {
    if (!text.trim()) return;

    try {
      setIsLoading(true);

      const fields = { text };

      const { data } = isEdit
        ? await axios.patch(`/comments/${commentId}`, fields)
        : await axios.post('/comments', { ...fields, post: postId });

      if (isEdit) {
        onEditComment?.({ _id: commentId, text });
      } else {
        onAddComment?.(data);
        setText('');
      }
    } catch (err) {
      console.warn(err);
      alert('Ошибка при сохранении комментария');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className={styles.root}>
        <Avatar classes={{ root: styles.avatar }} src={userData?.avatarUrl || ''} />
        <div className={styles.form}>
          <TextField
            label="Написать комментарий"
            variant="outlined"
            maxRows={10}
            multiline
            fullWidth
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <Button variant="contained" onClick={handleSubmit} disabled={isLoading}>
            {isEdit ? 'Сохранить' : 'Отправить'}
          </Button>
        </div>
      </div>
    </>
  );
};

// const handleSubmit = async () => {
//   if (!text.trim()) return;

//   try {
//     setIsLoading(true);
//     const { data } = await axios.post('/comments', {
//       text,
//       post: id,
//     });
//     setText('');
//     if (onAddComment) onAddComment(data);
//   } catch (err) {
//     console.warn(err);
//     alert('Ошибка при отправке комментария');
//   } finally {
//     setIsLoading(false);
//   }
// };
