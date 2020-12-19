import React, { useState, useCallback } from 'react';
import { withAuthRedirect } from 'auth';
import { register } from 'auth/auth-actions';
import useI18n from 'i18n/useI18n';
import LayoutDefault from 'components/layout/LayoutDefault';
import RegisterForm from 'components/auth/register/RegisterForm';

const UserRegisterPage = () => {
  const { t } = useI18n();
  const [response, setResponse] = useState(undefined);
  const onSubmit = useCallback((values, { setSubmitting }) => {
    values.role = 'role.business';
    register(values)
      .then(() => {
        setResponse('success');
        setSubmitting(false);
      })
      .catch(() => {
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
  if (response === 'failure') {
    return (
      <div className="register-form">
        <span className="failure">An error occurred on registration.</span>
      </div>
    );
  }
  return (
    <LayoutDefault>
      <RegisterForm
        title="auth.register.user.title"
        onSubmit={onSubmit}
        t={t}
      />
    </LayoutDefault>
  );
};

export default withAuthRedirect(UserRegisterPage);
