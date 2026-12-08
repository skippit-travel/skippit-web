import useSWRImmutable from 'swr/immutable';
import { useRouter } from 'next/router';
import api from 'actions/api';
import { paths } from 'actions/paths';
import LayoutDefault from 'components/layout/layout-default';
import styles from 'pages/auth/verify/verify-email-page.module.scss';

const confirm = ([path, token]: [string, string]) => api.put(path, undefined, { params: { token } });

const VerifyEmailPage = () => {
  const { token } = useRouter().query;
  const { data, error } = useSWRImmutable(typeof token === 'string' ? [paths.authConfirm, token] : null, confirm);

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
