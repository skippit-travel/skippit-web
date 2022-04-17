import { Backend, ajaxService } from "actions";
import { useState } from "react";
import Head from 'next/head';
import OtherDescription from "components/auth/register/other/OtherDescription";
import OtherForm from "components/auth/register/other/OtherForm";
import styled from "styled-components";
import Alert from "components/general/alert/Alert";
import useI18n from "i18n/useI18n";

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
const OtherDescriptionSC = styled(OtherDescription)`
  background-image: url("/img/landing_bg.webp");
  background-position: center center;
  background-size: cover;
  height: 100vh;
  display: flex;
  flex: 1;
  justify-content: center;
  flex-direction: column;
`;
const OtherFormSC = styled(OtherForm)`
  flex: 1;
`;

const ErrorsSC = styled.div`
  margin-top: 1em;
`;

const SuccessMessageSC = styled(Alert)`
  flex: 1;
  margin: 2em 1em;
`;

const RegisterOther = () => {
  const { t } = useI18n();
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const validate = (values) => {
    const errors = {};

    if (!values.accountTypes.length) {
      errors.accountTypes = "Please choose at least one account type!";
    } else if (!values.email) {
      errors.email = "Please type your email!";
    }

    return errors;
  };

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
      <OtherDescriptionSC />
      {success ? (
        <SuccessMessageSC key="success" severity="success">
          {t("auth.register.other.success")}
        </SuccessMessageSC>
      ) : (
        <OtherFormSC onSubmit={onSubmit} validate={validate}>
          <ErrorsSC>
            {error && (
              <Alert key={error} severity="error">
                {t(`auth.register.other.${error}`)}
              </Alert>
            )}
          </ErrorsSC>
        </OtherFormSC>
      )}
    </ContainerSC>
  );
};

export default RegisterOther;
