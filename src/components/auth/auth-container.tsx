import { ReactNode } from 'react';
import Alert from '@mui/material/Alert';
import Typography from '@mui/material/Typography';
import styles from 'components/auth/auth-container.module.scss';

type AuthContainerProps = {
  title: string;
  success?: string;
  children: ReactNode;
  className?: string;
};

const AuthContainer = ({ title, success, children, className = '' }: AuthContainerProps) => (
  <div className={`${styles.container} ${className ?? ''}`}>
    <div className={styles.content}>
      <Typography align="center" variant="h3" className={styles.title}>
        {title}
      </Typography>
      {children}
      {
        success && (
          <div className={styles.notification}>
            <Alert severity="info">{success}</Alert>
          </div>
        )
      }
    </div>
  </div>
);

export default AuthContainer;
