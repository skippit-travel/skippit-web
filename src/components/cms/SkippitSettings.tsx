import { Formik, Form } from 'formik';
import Button from 'components/general/button';
import CommissionType from 'utils/vars/admin/CommissionType';
import Typography from 'components/general/typography/Typography';
import SkippitSettingsDef from 'utils/shapes/cms/SkippitSettingsDef';
import NumberField from 'components/general/fields/NumberField';
import SelectField from 'components/general/fields/SelectField';
import CheckboxField from 'components/general/fields/CheckboxField';
import DatePickerField from 'components/general/fields/DatePickerField';
import styles from 'components/cms/SkippitSettings.module.scss';

type Props = {
  settings: SkippitSettingsDef;
  onSubmit: (values: SkippitSettingsDef) => void;
};

const SkippitSettings = ({ settings, onSubmit }: Props) => (
  <Formik
    initialValues={settings}
    onSubmit={onSubmit}
    enableReinitialize
  >
    <Form>
      <div className={styles.container}>
        <Typography variant="h3">Pricing</Typography>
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
        />
        <Typography variant="h3">Season</Typography>
        <DatePickerField
          name="highSeasonDateFrom"
          label="High season start"
        />
        <DatePickerField
          name="highSeasonDateTo"
          label="High season end"
        />
        <Typography variant="h3">Cancellation</Typography>
        <NumberField
          name="lowSeasonFullRefundDays"
          label="Low season full refund days"
          variant="outlined"
        />
        <NumberField
          name="lowSeasonPartialRefundDays"
          label="Low season partial refund days"
          variant="outlined"
        />
        <NumberField
          name="highSeasonFullRefundDays"
          label="High season full refund days"
          variant="outlined"
        />
        <NumberField
          name="highSeasonPartialRefundDays"
          label="High season partial refund days"
          variant="outlined"
        />
        <Button
          type="submit"
          color="primary"
          variant="contained"
        >
          Save
        </Button>
      </div>
    </Form>
  </Formik>
);

export default SkippitSettings;
