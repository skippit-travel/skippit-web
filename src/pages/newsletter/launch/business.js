import { useState } from 'react';
import { Backend, ajaxService } from 'actions';
import Head from 'next/head';
import useI18n from 'i18n/useI18n';
import Alert from 'components/general/alert/Alert';
import LaunchNewsletterDescription from 'components/public/newsletter/LaunchNewsletterDescription';
import LaunchNewsletterFormBusiness from 'components/public/newsletter/LaunchNewsletterFormBusiness';
import styled from 'styled-components';

const ContainerSC = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column-reverse;
  ${(props) => props.theme.breakpoints.desktop`
    display: flex;
    align-items: center;
    flex-direction: row;
  `}
`;
const DescriptionSC = styled(LaunchNewsletterDescription)`
  background-image: url("/img/landing_bg.webp");
  background-position: center center;
  background-size: cover;
  height: 100vh;
  display: flex;
  flex: 1;
  justify-content: center;
  flex-direction: column;
`;
const FormSC = styled(LaunchNewsletterFormBusiness)`
  flex: 1;
`;

const ErrorsSC = styled.div`
  margin-top: 1em;
`;

const SuccessMessageSC = styled(Alert)`
  flex: 1;
  margin: 2em 1em;
`;

const validate = (values) => {
  const errors = {};

  if (!values.accountTypes.length) {
    errors.accountTypes = "Please choose at least one account type!";
  }
  if (!values.email) {
    errors.email = "Please type your email!";
  }

  return errors;
};


const LaunchNewsletterBusinessPage = () => {
  const { t } = useI18n();
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const onSubmit = async (values) => {
    try {
      await ajaxService.post(Backend.NEWSLETTER, values);
      setSuccess(true);
    } catch (err) {
      setError(err.response.status);
    }
  };

  return (
    <ContainerSC>
      <Head>
        <title>Skippit</title>
      </Head>
      <DescriptionSC />
      {success ? (
        <SuccessMessageSC key="success" severity="success">
          {t("newsletter.launch.business.success")}
        </SuccessMessageSC>
      ) : (
        <FormSC onSubmit={onSubmit} validate={validate}>
          <ErrorsSC>
            {error && (
              <Alert key={error} severity="error">
                {t(`newsletter.launch.business.${error}`)}
              </Alert>
            )}
          </ErrorsSC>
        </FormSC>
      )}
    </ContainerSC>
  );
};

export default LaunchNewsletterBusinessPage;
