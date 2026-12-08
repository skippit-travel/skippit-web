import useSWRImmutable from 'swr/immutable';
import { useRouter } from 'next/router';
import api, { paths } from 'actions/api';
import LayoutDefault from 'components/layout/LayoutDefault';
import styles from 'pages/auth/verify/VerifyEmailPage.module.css';

const confirm = ([path, token]) => api.put(path, undefined, { params: { token } });

const VerifyEmailPage = () => {
  const { token } = useRouter().query;
  const { data, error } = useSWRImmutable(token ? [paths.authConfirm, token] : null, confirm);

  return (
    <LayoutDefault>
      {data && <div>Verified email!</div>}
      {error && (
        <div>
          <span className={styles.confirmMessage}>An error has been occurred when trying to verify your account.</span>
        </div>
      )}
    </LayoutDefault>
  );
};

export default VerifyEmailPage;
