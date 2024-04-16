import PropTypes from 'prop-types';
import { Formik, Form } from 'formik';
import CommissionType from 'utils/vars/admin/CommissionType';
import Button from 'components/general/button';
import { NumberField, SelectField, CheckboxField } from 'components/general/fields';
import styled from 'styled-components';

const ContainerSC = styled.div`
  width: 300px;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.small};
`;

const SkippitSettings = ({ settings, onSubmit }) => {
  return (
    <Formik
      initialValues={settings}
      onSubmit={onSubmit}
      enableReinitialize
    >
      <Form>
        <ContainerSC>
          <NumberField
            name="vat"
            label="VAT"
            variant="outlined"
          />
          <SelectField
            name="commissionType"
            label="Commission Type"
            options={[
              { label: CommissionType.FIXED, value: CommissionType.FIXED },
              { label: CommissionType.PERCENTAGE, value: CommissionType.PERCENTAGE },
            ]}
            variant="outlined"
          />
          <NumberField
            name="commission"
            label="Commission"
            variant="outlined"
          />
          <CheckboxField
            name="skipPayment"
            label="Skip Payment"
            variant="outlined"
          />
          <Button
            type="submit"
            color="primary"
            variant="contained"
          >
            Save
          </Button>
        </ContainerSC>
      </Form>
    </Formik>
  )
};

SkippitSettings.propTypes = {
  settings: PropTypes.shape({
    vat: PropTypes.string,
    commission: PropTypes.string,
    commissionType: PropTypes.string,
  }).isRequired,
  onSubmit: PropTypes.func.isRequired,
};

export default SkippitSettings;