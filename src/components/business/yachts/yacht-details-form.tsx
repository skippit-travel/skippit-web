import { Form, Formik } from 'formik';
import useI18n from 'i18n/use-i18n';
import FactList from 'components/general/fact-list';
import TextField from 'components/general/fields/text-field';
import NumberField from 'components/general/fields/number-field';
import SelectField from 'components/general/fields/select-field';
import { primaryButtonClass } from 'components/general/button/button-class';
import type * as Api from 'utils/shapes/api-types';

type Props = {
  yacht: Api.OwnerYachtResponse;
  options: Api.OwnerYachtOptionsResponse;
  specsEditable: boolean;
  presentationEditable: boolean;
  bookingEditable: boolean;
  onSave: (details: Api.OwnerYachtDetailsDto) => Promise<unknown>;
};


const NUMBERS = ['cabins', 'berths', 'wc', 'draught', 'enginePower', 'fuelTank', 'waterTank', 'maxPersons'] as const;
const CHARTER_TYPES: Api.CharterType[] = ['SKIPPERED', 'BAREBOAT'];
const POSITIVE: (typeof NUMBERS)[number][] = ['draught', 'enginePower'];

const toNumber = (value: string | number | null | undefined) => (value === '' || value == null ? undefined : Number(value));

const YachtDetailsForm = ({ yacht, options, specsEditable, presentationEditable, bookingEditable, onSave }: Props) => {
  const { t } = useI18n();
  const identityEditable = specsEditable && yacht.identityEditable;
  const optionsOf = (items: Api.YachtOption[]) => items.map(item => ({ value: item.id, label: item.name }));
  const nameOf = (items: Api.YachtOption[], id?: number) => items.find(item => item.id === id)?.name;
  const quantities = new Map(yacht.equipment.map(item => [item.id, item.quantity ?? 1]));

  const initialValues = {
    name: yacht.name ?? '',
    category: yacht.category ?? '',
    builder: yacht.builder ?? '',
    model: yacht.model ?? '',
    ...Object.fromEntries(NUMBERS.map(key => [key, yacht[key] ?? ''])) as Record<(typeof NUMBERS)[number], number | ''>,
    sailType: yacht.sailType ?? '',
    steeringType: yacht.steeringType ?? '',
    charterType: yacht.charterType,
    descriptionEn: yacht.descriptionEn ?? '',
    descriptionEl: yacht.descriptionEl ?? '',
    equipment: yacht.equipment.map(item => item.id),
  };
  type Values = typeof initialValues;

  const submit = (values: Values) =>
    onSave({
      name: values.name.trim(),
      category: toNumber(values.category),
      builder: values.builder.trim() || undefined,
      model: values.model.trim() || undefined,
      ...Object.fromEntries(NUMBERS.map(key => [key, toNumber(values[key])])),
      sailType: toNumber(values.sailType),
      steeringType: toNumber(values.steeringType),
      charterType: values.charterType,
      descriptionEn: values.descriptionEn.trim() || undefined,
      descriptionEl: values.descriptionEl.trim() || undefined,
      equipment: values.equipment.map(id => ({ id, quantity: quantities.get(id) ?? 1 })),
    });

  return (
    <Formik key={JSON.stringify(initialValues)} initialValues={initialValues} onSubmit={submit}>
      {({ isSubmitting }) => (
        <Form className="flex flex-col gap-5" aria-label={t('yachts.details')}>
          {identityEditable ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField name="name" label={t('yachts.field.name')} required maxLength={120} />
              <SelectField name="category" label={t('yachts.field.category')} options={optionsOf(options.categories)} required />
              <TextField name="builder" label={t('yachts.field.builder')} required maxLength={120} />
              <TextField name="model" label={t('yachts.field.model')} required maxLength={120} />
            </div>
          ) : (
            <FactList
              facts={[
                { label: t('yachts.field.name'), value: yacht.name },
                { label: t('yachts.field.category'), value: nameOf(options.categories, yacht.category) },
                { label: t('yachts.field.builder'), value: yacht.builder },
                { label: t('yachts.field.model'), value: yacht.model },
              ]}
            />
          )}
          {specsEditable ? (
            <>
              <div className="grid gap-4 sm:grid-cols-4">
                {NUMBERS.map(key => <NumberField key={key} name={key} label={t(`yachts.field.${key}`)} min={POSITIVE.includes(key) ? 0.1 : 0} step={POSITIVE.includes(key) ? 'any' : 1} />)}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField name="sailType" label={t('yachts.field.sailType')} options={optionsOf(options.sailTypes)} />
                <SelectField name="steeringType" label={t('yachts.field.steeringType')} options={optionsOf(options.steeringTypes)} />
              </div>
              <SelectField name="equipment" multiple label={t('yachts.field.equipment')} options={optionsOf(options.equipment)} />
            </>
          ) : (
            <FactList
              facts={[
                ...NUMBERS.map(key => ({ label: t(`yachts.field.${key}`), value: yacht[key] })),
                { label: t('yachts.field.sailType'), value: nameOf(options.sailTypes, yacht.sailType) },
                { label: t('yachts.field.steeringType'), value: nameOf(options.steeringTypes, yacht.steeringType) },
                { label: t('yachts.field.equipment'), value: yacht.equipment.map(item => nameOf(options.equipment, item.id)).filter(Boolean).join(', ') },
              ]}
            />
          )}
          {bookingEditable && (
            <SelectField name="charterType" label={t('yachts.field.charterType')} options={CHARTER_TYPES.map(type => ({ value: type, label: t(`yachts.charter.${type}`) }))} required />
          )}
          {presentationEditable ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField name="descriptionEn" label={t('yachts.field.descriptionEn')} multiline minRows={5} maxLength={5000} />
              <TextField name="descriptionEl" label={t('yachts.field.descriptionEl')} multiline minRows={5} maxLength={5000} />
            </div>
          ) : (
            <p className="m-0 text-[15px] whitespace-pre-line text-body">{yacht.descriptionEn}</p>
          )}
          {(identityEditable || specsEditable || presentationEditable || bookingEditable) && (
            <div>
              <button type="submit" disabled={isSubmitting} className={primaryButtonClass}>{t('yachts.save')}</button>
            </div>
          )}
        </Form>
      )}
    </Formik>
  );
};

export default YachtDetailsForm;
