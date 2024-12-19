import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { ajaxService, Backend } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import styles from 'pages/auth/verify/VerifyEmailPage.module.css';

const VerifyEmailPage = () => {
  const router = useRouter();
  const [response, setResponse] = useState(undefined);

  useEffect(() => {
    ajaxService
      .put(Backend.AUTHENTICATION_REGISTER_CONFIRM, undefined, { params: { token: router.query.token } })
      .then(() => setResponse('success'))
      .catch(() => setResponse('error'));
  }, [router.query.token]);

  return (
    <LayoutDefault>
      {response === 'success' && <div>Verified email!</div>}
      {response === 'error' && (
        <div>
          <span className={styles.confirmMessage}>An error has been occurred when trying to verify your account.</span>
        </div>
      )}
    </LayoutDefault>
  );
};

export default VerifyEmailPage;
