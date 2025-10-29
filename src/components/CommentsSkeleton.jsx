import { Divider, ListItem, ListItemAvatar, Skeleton } from '@mui/material';
import React from 'react';

export const CommentsSkeleton = () => {
  return (
    <React.Fragment>
      <ListItem alignItems="flex-start" /* ... остальные props без secondaryAction */>
        <ListItemAvatar>
          <Skeleton variant="circular" width={40} height={40} />
        </ListItemAvatar>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <Skeleton variant="text" height={25} width={120} />
          <Skeleton variant="text" height={18} width={230} />
        </div>
      </ListItem>
      <Divider variant="inset" component="li" />
    </React.Fragment>
  );
};
