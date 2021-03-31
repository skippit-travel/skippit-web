import { useState, useCallback } from 'react';
import useI18n from 'i18n/useI18n';
import { withAuthRedirect } from 'auth';
import { Backend, ajaxService } from 'actions';
import { Formik } from 'formik';
import Button from 'components/general/button';
import Alert from 'components/general/alert/Alert';
import { TextField } from 'components/general/fields';
import LayoutDefault from 'components/layout/LayoutDefault';
import Typography from 'components/general/typography/Typography';
import { AuthForm, AuthFormActions } from 'components/auth/auth-components';
import styled from 'styled-components';

const LoginSC = styled.div`
  width: 100%;
  ${(props) => props.theme.breakpoints.tablet`
    width: 500px;
  `}
`;
const FormSC = styled(AuthForm)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.small};
`;
const NotificationSC = styled.div`
  margin: 2em 0;
`;

function validate(values) {
  const errors = {};
  if (!values.username) errors.username = 'Please type your email!';
  return errors;
}

function ForgotPasswordPage() {
  const { t } = useI18n();
  const [success, setSuccess] = useState(false);

  const onSubmit = useCallback((values) => {
    ajaxService.post(Backend.FORGOT_PASSWORD, values.username)
      .then(() => setSuccess(true));
  }, []);

  return (
    <LayoutDefault>
      <LoginSC>
        <Typography color="inherit" align="center" variant="h3" marked="center">
          {t('auth.forgot.title')}
        </Typography>
        {
          !success && (
            <Formik
              initialValues={{ username: '' }}
              validate={validate}
              onSubmit={onSubmit}
            >
              {
                ({ handleSubmit }) => (
                  <FormSC onSubmit={handleSubmit}>
                    <TextField
                      type="email"
                      name="username"
                      label={t('auth.forgot.email')}
                      placeholder={t('auth.forgot.email')}
                      variant="outlined"
                      autoComplete="username"
                    />
                    <AuthFormActions>
                      <Button type="submit" variant="contained" color="primary" size="large" fullWidth>{t('auth.forgot.submit')}</Button>
                    </AuthFormActions>
                  </FormSC>
                )
              }
            </Formik>
          )
        }
        {
          success && (
            <NotificationSC>
              <Alert severity="info">{t('auth.forgot.success')}</Alert>
            </NotificationSC>
          )
        }
      </LoginSC>
    </LayoutDefault>
  );
}

export default withAuthRedirect(ForgotPasswordPage);
