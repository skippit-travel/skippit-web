import PropTypes from 'prop-types';
import { Formik, Form } from 'formik';
import useI18n from 'i18n/useI18n';
import AccountType, { AccountTypeOptions } from 'utils/vars/commons/AccountType';
import Button from 'components/general/button';
import Typography from 'components/general/typography/Typography';
import { TextField, SelectField } from 'components/general/fields';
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
  accountTypes: [],
};

const OtherForm = ({ onSubmit, className, validate, children }) => {
  const { t } = useI18n();
  return (
    <ContainerSC className={className}>
      <DescriptionSC color="inherit" align="center" variant="h5">
        {t('auth.register.form.description')}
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
                name="accountTypes"
                // label={t('auth.register.other.types')}
                label={t('auth.register.other.types.placeholder')}
                options={AccountTypeOptions.map(option => ({ ...option, label: t(option.label) }))}
                labelProp="label"
                valueProp="value"
                multiple
                as={SelectField}
              />
              <FieldSC
                type="email"
                name="email"
                label={t('auth.register.other.email')}
                // placeholder={t('auth.register.other.email')}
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
                {t('auth.register.other.submit')}
              </Button>
            </Form>
          )
        }
      </Formik>
      {children}
    </ContainerSC>
  );
};

OtherForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default OtherForm;
