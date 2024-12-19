import useI18n from 'i18n/useI18n';
import { Formik, Form } from 'formik';
import Button from 'components/general/button';
import { NumberField, CheckboxField } from 'components/general/fields';
import styles from 'components/general/availability/AvailabilityOptionsForm.module.css';

type Props = {
  data: {
    requireApproval?: boolean;
    minDays?: string;
    maxDays?: string;
  };
  onSubmit: (values: any) => void;
};

const AvailabilityOptionsForm = ({ data, onSubmit }: Props) => {
  const { t } = useI18n();
  return (
    <div className={styles.container}>
      <Formik initialValues={data} onSubmit={onSubmit} enableReinitialize>
        <Form className={styles.form}>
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
          <CheckboxField name="requireApproval" label={t('AvailabilityOptionsForm.require.approval')} />
          <Button type="submit" color="primary" variant="contained" className={styles.save}>
            {t('AvailabilityOptionsForm.save')}
          </Button>
        </Form>
      </Formik>
    </div>
  );
};

export default AvailabilityOptionsForm;
