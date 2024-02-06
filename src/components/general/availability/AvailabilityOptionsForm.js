import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { Formik, Form } from 'formik';
import Button from 'components/general/button';
import { NumberField, CheckboxField } from 'components/general/fields';
import styled from 'styled-components';

const ContainerSC = styled.div`
    width: 100%;
    padding-bottom: ${props => props.theme.space.medium};
    margin-bottom: ${props => props.theme.space.medium};
    border-bottom: 1px solid #eee;
`;
const FormSC = styled(Form)`
    width: 100%;
    display: flex;
    align-items: center;
    gap: ${props => props.theme.space.medium};
`;
const SaveSC = styled(Button)`
    && {
        margin-left: auto;
    }
`;

const AvailabilityOptionsForm = ({ data, onSubmit }) => {
  const { t } = useI18n();
  return (
    <ContainerSC>
      <Formik
        initialValues={data}
        onSubmit={onSubmit}
        enableReinitialize
      >
        <FormSC>
          <NumberField
            name="minDays"
            variant="outlined"
            label={t('AvailabilityOptionsForm.min.days')}
            placeholder={t('AvailabilityOptionsForm.min.days')}
          />
          <NumberField
            name="maxDays"
            variant="outlined"
            label={t('AvailabilityOptionsForm.max.days')}
            placeholder={t('AvailabilityOptionsForm.max.days')}
          />
          <CheckboxField
            name="requireApproval"
            label={t('AvailabilityOptionsForm.require.approval')}
          />
          <SaveSC
            type="submit"
            color="primary"
            variant="contained"
          >
            {t('AvailabilityOptionsForm.save')}
          </SaveSC>
        </FormSC>
      </Formik>
    </ContainerSC>
  );
};

AvailabilityOptionsForm.propTypes = {
  data: PropTypes.shape({
    requireApproval: PropTypes.bool,
    minDays: PropTypes.string,
    maxDays: PropTypes.string
  }).isRequired,
  onSubmit: PropTypes.func.isRequired,
}

export default AvailabilityOptionsForm;