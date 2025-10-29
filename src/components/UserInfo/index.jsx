import styles from './UserInfo.module.scss';

export const UserInfo = ({ avatarUrl, fullName, additionalText }) => {
  const baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:4444';

  return (
    <div className={styles.root}>
      <img
        className={styles.avatar}
        src={avatarUrl ? `${baseUrl}/uploads/${avatarUrl}` : '/noavatar.png'}
        alt={fullName}
      />
      <div className={styles.userDetails}>
        <span className={styles.userName}>{fullName}</span>
        <span className={styles.additional}>{additionalText}</span>
      </div>
    </div>
  );
};
