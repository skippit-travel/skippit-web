import React, { useState, useCallback } from 'react';
import { withAuthRedirect } from 'auth';
import { register } from 'auth/auth-actions';
import useI18n from 'i18n/useI18n';
import { useRouter } from 'next/router';
import LayoutDefault from 'components/layout/LayoutDefault';
import RegisterForm from 'components/auth/register/RegisterForm';
import Alert from 'components/general/alert/Alert';
import styled from 'styled-components';

const ErrorSC = styled.div`
  margin-bottom: 1em;
`;

const BusinessRegisterPage = () => {
  const { t } = useI18n();
  const router = useRouter();
  const [response, setResponse] = useState(undefined);
  const [errorMessage, setErrorMessage] = useState('');
  const onSubmit = useCallback((values, { setSubmitting }) => {
    values.role = 'role.business';
    register(values)
      .then(() => {
        router.push('/business/profile/listing/licence');
        setResponse('success');
        setSubmitting(false);
      })
      .catch((e) => {
        setErrorMessage(e.response.data.validationErrors[0].message);
        setResponse('failure');
        setSubmitting(false);
      });
  }, []);

  if (response === 'success') {
    return (
      <div className="register-form">
        <span className="success">A confirmation email has been sent to you!</span>
      </div>
    );
  }

  return (
    <LayoutDefault>
      {
        // TODO: move the error inside the form so the error "lives" above the button
        response === 'failure' && <ErrorSC><Alert severity="error">{errorMessage}</Alert></ErrorSC>
      }
      <RegisterForm
        title="auth.register.business.title"
        onSubmit={onSubmit}
        t={t}
      />
    </LayoutDefault>
  );
};

export default withAuthRedirect(BusinessRegisterPage, false);
