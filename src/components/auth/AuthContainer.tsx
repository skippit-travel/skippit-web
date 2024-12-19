import { ReactNode } from 'react';
import Alert from 'components/general/alert/Alert';
import Typography from 'components/general/typography/Typography';
import styles from 'components/auth/AuthContainer.module.scss';

type AuthContainerProps = {
  title: string;
  success?: string;
  children: ReactNode;
  className?: string;
};

export const AuthContainer = ({ title, success, children, className = '' }: AuthContainerProps) => (
  <div className={`${styles.container} ${className ?? ''}`}>
    <div className={styles.content}>
      <Typography color="inherit" align="center" variant="h3" marked="center">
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
