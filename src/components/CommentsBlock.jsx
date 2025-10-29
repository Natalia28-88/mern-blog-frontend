import React from 'react';
import { Element } from 'react-scroll';

import { SideBlock } from './SideBlock';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';

import { useDispatch, useSelector } from 'react-redux';
import { fetchToggleLike } from '../redux/slices/commentsSlice';
import { Link } from 'react-router-dom';
import { CommentsSkeleton } from './CommentsSkeleton';
import { CommentActions } from './CommentActions';
import { AddComment } from './AddComment';

export const CommentsBlock = ({
  items,
  children,
  isLoading = true,
  isFullPost = false,
  isEditable = false,
  onClickRemove: onClickRemoveProp,
}) => {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.auth.data);
  const userId = userData?._id;

  const [likedComments, setLikedComments] = React.useState({});
  const [editingComment, setEditingComment] = React.useState(null);
  const [localComments, setLocalComments] = React.useState(items || []);

  React.useEffect(() => {
    setLocalComments(items);
  }, [items]);

  const handleToggleLike = (commentId, isLiked) => {
    if (!userId) return;
    dispatch(fetchToggleLike(commentId));

    setLikedComments((prev) => ({
      ...prev,
      [commentId]: !isLiked,
    }));
  };

  const onClickRemove = (id) => {
    onClickRemoveProp(id);
  };

  const onClickUpdate = (comment) => {
    setEditingComment(comment);
  };

  const handleEditComment = (updatedComment) => {
    setLocalComments((prev) =>
      prev.map((c) => (c._id === updatedComment._id ? { ...c, text: updatedComment.text } : c)),
    );
    setEditingComment(null);
  };

  const handleAddComment = (newComment) => {
    setLocalComments((prev) => [newComment, ...prev]);
  };

  return (
    <SideBlock title="Комментарии">
      {/* <CommentsSort sortBy={sortBy} onChange={onChangeSort} /> */}
      <Element name="comments">
        <List>
          {(isLoading ? [...Array(5)] : localComments).map((obj, index) => {
            if (isLoading) {
              return (
                <React.Fragment key={index}>
                  <CommentsSkeleton />
                </React.Fragment>
              );
            }

            const isLiked = likedComments[obj._id] ?? (userId ? obj.likes.includes(userId) : false);

            return (
              <React.Fragment key={obj._id}>
                <Element name={`comment-${obj._id}`}>
                  {editingComment?._id === obj._id ? (
                    <div style={{ width: '100%', marginBottom: 8 }}>
                      <AddComment
                        isEdit
                        initialText={obj.text}
                        commentId={obj._id}
                        onEditComment={handleEditComment}
                        fullWidth
                      />
                    </div>
                  ) : (
                    <ListItem
                      alignItems="flex-start"
                      secondaryAction={
                        <CommentActions
                          commentId={obj._id}
                          userId={userId}
                          isLiked={isLiked}
                          likes={obj.likes}
                          isEditable={isEditable}
                          isFullPost={isFullPost}
                          isLoading={isLoading}
                          handleToggleLike={handleToggleLike}
                          commentUserId={obj.user?._id}
                          onClickRemove={() => onClickRemove(obj._id)}
                          onClickUpdate={() => onClickUpdate(obj)}
                        />
                      }
                    >
                      <ListItemAvatar>
                        <Avatar alt={obj.user.fullName} src={obj.user.avatarUrl} />
                      </ListItemAvatar>

                      {isFullPost ? (
                        <ListItemText
                          primary={obj.user.fullName}
                          secondary={obj.text}
                          sx={{
                            wordBreak: 'break-word',
                            overflowWrap: 'anywhere',
                            paddingRight: '100px',
                          }}
                        />
                      ) : (
                        <ListItemText
                          primary={
                            <Link
                              to={`/posts/${obj.post}?commentId=${obj._id}`}
                              style={{ textDecoration: 'none', color: 'inherit' }}
                            >
                              {obj.user.fullName}
                            </Link>
                          }
                          secondary={
                            <Link
                              to={`/posts/${obj.post}?commentId=${obj._id}`}
                              style={{ textDecoration: 'none', color: 'inherit' }}
                            >
                              {obj.text}
                            </Link>
                          }
                          sx={{
                            wordBreak: 'break-word',
                            overflowWrap: 'anywhere',
                            paddingRight: '100px',
                          }}
                        />
                      )}
                    </ListItem>
                  )}
                </Element>
                <Divider variant="inset" component="li" />
              </React.Fragment>
            );
          })}
        </List>
      </Element>
      {children &&
        React.Children.map(children, (child) =>
          React.isValidElement(child)
            ? React.cloneElement(child, { onAddComment: handleAddComment })
            : child,
        )}
    </SideBlock>
  );
};

// !isLoading && (
//   <Box display="flex" gap={1}>
//     <IconButton
//       size="small"
//       onClick={() =>
//         handleToggleLike(
//           obj._id,
//           likedComments[obj._id] ?? (userId ? obj.likes.includes(userId) : false),
//         )
//       }
//       color={
//         likedComments[obj._id] ?? (userId ? obj.likes.includes(userId) : false)
//           ? 'error'
//           : 'default'
//       }
//       disabled={!userId}
//       title={userId ? '' : 'Только для авторизованных пользователей'}
//     >
//       {likedComments[obj._id] ?? (userId ? obj.likes.includes(userId) : false) ? (
//         <FavoriteIcon fontSize="small" />
//       ) : (
//         <FavoriteOutlineIcon fontSize="small" />
//       )}
//     </IconButton>
//     {(() => {
//       const isLiked = likedComments[obj._id] ?? (userId ? obj.likes.includes(userId) : false);
//       const originalCount = obj.likes.length;
//       const displayedLikesCount = isLiked
//         ? originalCount + (userId && !obj.likes.includes(userId) ? 1 : 0)
//         : originalCount - (userId && obj.likes.includes(userId) ? 1 : 0);

//       return displayedLikesCount > 0 ? (
//         <Box
//           sx={{
//             fontSize: '0.75rem',
//             color: 'text.secondary',
//             lineHeight: 1,
//             marginLeft: '-4px',
//             display: 'flex',
//             alignItems: 'center',
//           }}
//         >
//           {displayedLikesCount}
//         </Box>
//       ) : null;
//     })()}
//     {isFullPost && isEditable && obj.user && userId === obj.user._id && (
//       <>
//         <IconButton size="small" color="default">
//           <EditIcon fontSize="small" />
//         </IconButton>
//         <IconButton size="small" color="default">
//           <DeleteIcon fontSize="small" />
//         </IconButton>
//       </>
//     )}
//   </Box>
// );
