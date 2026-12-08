import { FieldValidator, useField, useFormikContext } from 'formik';
import useI18n from 'i18n/use-i18n';

export default function useFormField<Value>(name: string, errorName = name, validate?: FieldValidator) {
  const { t } = useI18n();
  const [field, , helpers] = useField<Value>({ name, validate });
  const meta = useFormikContext().getFieldMeta(errorName);
  const error = meta.touched && typeof meta.error === 'string' ? t(meta.error) : undefined;
  return { field, helpers, error };
}
