import PropTypes from 'prop-types';
import { Formik, Form } from 'formik';
import useI18n from 'i18n/useI18n';
import AccountType from 'utils/vars/commons/AccountType';
import Button from 'components/general/button';
import { TextField } from 'components/general/fields';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const ContainerSC = styled.div`
  padding: ${props => props.theme.space.xlarge};
`;
const DescriptionSC = styled(Typography)`
  && {
    margin-bottom: ${props => props.theme.space.medium};
  }
`;
const FieldSC = styled.div`
  width: 100%;
  height: 85px;
`;

const InitialValues = {
  email: '',
  accountTypes: [AccountType.CLIENT],
};

const LaunchNewsletterFormClient = ({ onSubmit, className, validate, children }) => {
  const { t } = useI18n();
  return (
    <ContainerSC className={className}>
      <DescriptionSC color="inherit" align="center" variant="h5">
        {t('newsletter.launch.client.form.title')}
      </DescriptionSC>
      <Formik
        initialValues={InitialValues}
        onSubmit={onSubmit}
        validate={validate}
      >
        {
          () => (
            <Form>
              <FieldSC
                type="email"
                name="email"
                label={t('newsletter.launch.client.form.email')}
                // placeholder={t(newsletter.launch.client.form.email)}
                variant="outlined"
                as={TextField}
              />
              <Button
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                fullWidth
                // disabled={isSubmitting}
              >
                {t('newsletter.launch.client.form.submit')}
              </Button>
            </Form>
          )
        }
      </Formik>
      {children}
    </ContainerSC>
  );
};

LaunchNewsletterFormClient.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default LaunchNewsletterFormClient;
