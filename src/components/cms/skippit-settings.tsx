import { Form, Formik } from 'formik';
import useI18n from 'i18n/use-i18n';
import CommissionType from 'utils/vars/admin/commission-type';
import FormSection from 'components/general/form-section';
import SkippitSettingsDef from 'utils/shapes/cms/skippit-settings-def';
import NumberField from 'components/general/fields/number-field';
import SelectField from 'components/general/fields/select-field';
import CheckboxField from 'components/general/fields/checkbox-field';
import DatePickerField from 'components/general/fields/date-picker-field';
import { primaryButtonClass } from 'components/general/button/button-class';

type Props = {
  settings: SkippitSettingsDef;
  onSubmit: (values: SkippitSettingsDef) => Promise<void>;
};

const SkippitSettings = ({ settings, onSubmit }: Props) => {
  const { t } = useI18n();
  return (
    <Formik initialValues={settings} onSubmit={onSubmit} enableReinitialize>
      {({ isSubmitting }) => (
        <Form className="flex max-w-2xl flex-col divide-y divide-line">
          <FormSection title={t('admin.settings.pricing')}>
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField name="vat" label={t('admin.settings.vat')} />
              <SelectField
                name="commissionType"
                label={t('admin.settings.commissionType')}
                options={[
                  { label: CommissionType.FIXED, value: CommissionType.FIXED },
                  { label: CommissionType.PERCENTAGE, value: CommissionType.PERCENTAGE },
                ]}
              />
              <NumberField name="commission" label={t('admin.settings.commission')} />
            </div>
            <CheckboxField name="skipPayment" label={t('admin.settings.skipPayment')} />
          </FormSection>
          <FormSection title={t('admin.settings.season')}>
            <div className="grid gap-4 sm:grid-cols-2">
              <DatePickerField name="highSeasonDateFrom" label={t('admin.settings.highSeasonFrom')} />
              <DatePickerField name="highSeasonDateTo" label={t('admin.settings.highSeasonTo')} />
            </div>
          </FormSection>
          <FormSection title={t('admin.settings.cancellation')}>
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField name="lowSeasonFullRefundDays" label={t('admin.settings.lowSeasonFullRefundDays')} />
              <NumberField name="lowSeasonPartialRefundDays" label={t('admin.settings.lowSeasonPartialRefundDays')} />
              <NumberField name="highSeasonFullRefundDays" label={t('admin.settings.highSeasonFullRefundDays')} />
              <NumberField name="highSeasonPartialRefundDays" label={t('admin.settings.highSeasonPartialRefundDays')} />
              <NumberField name="partialRefundPercent" required min={0} max={100} label={t('admin.settings.partialRefundPercent')} />
            </div>
          </FormSection>
          <FormSection title={t('admin.settings.payouts')}>
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField name="payoutDelayDays" required min={0} label={t('admin.settings.payoutDelayDays')} />
            </div>
          </FormSection>
          <div className="pt-6">
            <button type="submit" disabled={isSubmitting} className={primaryButtonClass}>{t('admin.settings.save')}</button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default SkippitSettings;
