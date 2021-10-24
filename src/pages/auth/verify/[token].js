import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { AuthUtils } from 'auth';
import { ajaxService, Backend } from 'actions';
import LayoutDefault from 'components/layout/LayoutDefault';
import styled from 'styled-components';

const ConfirmMessageSC = styled.span`
  color: #FF0000;
`;

const VerifyEmailPage = () => {
  const router = useRouter();
  const [response, setResponse] = useState(undefined);
  useEffect(() => {
    ajaxService.put(Backend.REGISTER_CONFIRM, undefined, { params: { token: router.query.token }})
      .then(res => {
        AuthUtils.load(res.data);
        setResponse('success');
      })
      .catch(() => setResponse('error'));
  }, [router.query.token]);

  return (
    <LayoutDefault>
      {
        response === 'success' && (
          <div>
            Verified email!
          </div>
        )
      }
      {
        response === 'error' && (
          <div>
            <ConfirmMessageSC>
              An error has been occurred when trying to verify your account.
            </ConfirmMessageSC>
          </div>
        )
      }
    </LayoutDefault>
  );
};

export default VerifyEmailPage;
