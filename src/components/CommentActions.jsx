import { IconButton, Box } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import FavoriteOutlineIcon from '@mui/icons-material/FavoriteBorder';
import SaveIcon from '@mui/icons-material/CheckBoxOutlined';

export const CommentActions = ({
  commentId,
  userId,
  isLiked,
  likes,
  isEditable,
  isFullPost,
  isLoading,
  handleToggleLike,
  commentUserId,
  onClickRemove,
  onClickSubmit,
  onClickUpdate,
  isEditting = false,
}) => {
  const originalCount = likes.length;

  const displayedLikesCount = isLiked
    ? originalCount + (userId && !likes.includes(userId) ? 1 : 0)
    : originalCount - (userId && likes.includes(userId) ? 1 : 0);

  if (isLoading) return null;

  return (
    <Box display="flex" gap={1}>
      <IconButton
        size="small"
        onClick={() => handleToggleLike(commentId, isLiked)}
        color={isLiked ? 'error' : 'default'}
        disabled={!userId}
        title={userId ? '' : 'Только для авторизованных пользователей'}
      >
        {isLiked ? <FavoriteIcon fontSize="small" /> : <FavoriteOutlineIcon fontSize="small" />}
      </IconButton>
      {displayedLikesCount > 0 ? (
        <Box
          sx={{
            fontSize: '0.75rem',
            color: 'text.secondary',
            lineHeight: 1,
            marginLeft: '-4px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {displayedLikesCount}
        </Box>
      ) : null}
      {isFullPost && isEditable && userId === commentUserId && (
        <>
          {isEditting ? (
            <IconButton size="small" color="default" onClick={onClickSubmit}>
              <SaveIcon fontSize="small" />
            </IconButton>
          ) : (
            <IconButton size="small" color="default" onClick={onClickUpdate}>
              <EditIcon fontSize="small" />
            </IconButton>
          )}

          <IconButton size="small" color="default" onClick={onClickRemove}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </>
      )}
    </Box>
  );
};
