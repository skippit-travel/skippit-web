import { useState } from 'react';
import { Form, Formik } from 'formik';
import { MapPin, Trash2 } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import useFormField from 'components/general/fields/use-form-field';
import PlacePicker from 'components/general/places/place-picker';
import FieldFrame from 'components/general/inputs/field-frame';
import { controlClass } from 'components/general/inputs/control-class';
import TextField from 'components/general/fields/text-field';
import NumberField from 'components/general/fields/number-field';
import SelectField from 'components/general/fields/select-field';
import CheckboxField from 'components/general/fields/checkbox-field';
import DatePickerField from 'components/general/fields/date-picker-field';
import { iconButtonClass, primaryButtonClass } from 'components/general/button/button-class';
import type { PlaceDef } from 'utils/shapes/commons/location-shapes';
import type * as Api from 'utils/shapes/api-types';

const DAYS: Api.DayOfWeek[] = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];

type Props = {
  schedules: Api.OwnerYachtSchedule[];
  editable: boolean;
  onSave: (schedules: Api.OwnerScheduleDto[]) => Promise<boolean>;
};

const DepartureField = ({ name, label }: { name: string; label: string }) => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const { field, helpers, error } = useFormField<PlaceDef | null>(name);
  return (
    <FieldFrame label={label} required error={error}>
      <PlacePicker value={field.value ?? undefined} onChange={place => helpers.setValue(place)} setup open={open} onOpenChange={setOpen}>
        <button type="button" name={name} className={`${controlClass(Boolean(error))} flex h-12 cursor-pointer items-center gap-2 text-left`}>
          <MapPin className="size-4 shrink-0 text-muted" aria-hidden />
          <span className={field.value ? '' : 'text-muted'}>{field.value?.name ?? t('yachts.departures.choose')}</span>
        </button>
      </PlacePicker>
    </FieldFrame>
  );
};

const CHECK_IN_TIME = '17:00';
const CHECK_OUT_TIME = '09:00';

const toDto = (schedule: Api.OwnerYachtSchedule): Api.OwnerScheduleDto => ({
  departure: schedule.departure.ref,
  checkInDays: schedule.checkInDays,
  checkOutDays: schedule.checkOutDays,
  checkInTime: schedule.checkInTime ?? CHECK_IN_TIME,
  checkOutTime: schedule.checkOutTime ?? CHECK_OUT_TIME,
  minNights: schedule.minNights,
  validFrom: schedule.validFrom,
  validTo: schedule.validTo,
  weeklyRates: schedule.weeklyRates,
});

const YachtDepartures = ({ schedules, editable, onSave }: Props) => {
  const { t } = useI18n();
  const dayOptions = DAYS.map(day => ({ value: day, label: t(`yachts.day.${day}`) }));
  const days = (list: Api.DayOfWeek[]) => list.map(day => t(`yachts.day.${day}`)).join(', ');
  const initialValues = {
    departure: null as PlaceDef | null,
    checkInDays: [] as Api.DayOfWeek[],
    checkOutDays: [] as Api.DayOfWeek[],
    checkInTime: CHECK_IN_TIME,
    checkOutTime: CHECK_OUT_TIME,
    minNights: '' as number | '',
    validFrom: null as string | null,
    validTo: null as string | null,
    weeklyRates: false,
  };

  return (
    <div className="flex flex-col gap-4">
      {schedules.length === 0 && <p className="m-0 text-[15px] text-muted">{t('yachts.departures.empty')}</p>}
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {schedules.map((schedule, index) => (
          <li key={`${schedule.departure.ref}-${schedule.validFrom ?? ''}-${index}`} className="flex items-center gap-3 rounded-control bg-tint px-4 py-3 text-[15px]" data-departure={schedule.departure.name}>
            <span className="min-w-0 flex-1">
              <span className="font-semibold text-ink">{schedule.departure.name}</span>
              {' · '}
              {t('yachts.departures.summary', {
                checkIn: days(schedule.checkInDays),
                checkOut: days(schedule.checkOutDays),
                nights: schedule.minNights ?? 1,
              })}
              {(schedule.validFrom || schedule.validTo) && ` · ${schedule.validFrom ?? '…'} – ${schedule.validTo ?? '…'}`}
            </span>
            {editable && (
              <button type="button" aria-label={t('yachts.departures.remove', { name: schedule.departure.name })} onClick={() => onSave(schedules.filter((_, at) => at !== index).map(toDto))} className={`${iconButtonClass} text-danger hover:bg-danger-tint`}>
                <Trash2 className="size-4" aria-hidden />
              </button>
            )}
          </li>
        ))}
      </ul>
      {editable && (
        <Formik
          initialValues={initialValues}
          onSubmit={(values, { resetForm }) => {
            if (!values.departure) return;
            return onSave([
              ...schedules.map(toDto),
              {
                departure: values.departure.ref,
                checkInDays: values.checkInDays,
                checkOutDays: values.checkOutDays.length ? values.checkOutDays : values.checkInDays,
                checkInTime: values.checkInTime,
                checkOutTime: values.checkOutTime,
                minNights: values.minNights === '' ? undefined : Number(values.minNights),
                validFrom: values.validFrom ?? undefined,
                validTo: values.validTo ?? undefined,
                weeklyRates: values.weeklyRates,
              },
            ]).then(saved => saved && resetForm());
          }}
        >
          {({ isSubmitting, values }) => (
            <Form className="grid gap-4 rounded-panel border border-line p-5 sm:grid-cols-2" aria-label={t('yachts.departures.add')}>
              <DepartureField name="departure" label={t('yachts.departures.point')} />
              <NumberField name="minNights" label={t('yachts.departures.minNights')} min={1} />
              <SelectField name="checkInDays" multiple label={t('yachts.departures.checkInDays')} options={dayOptions} required />
              <SelectField name="checkOutDays" multiple label={t('yachts.departures.checkOutDays')} options={dayOptions} />
              <TextField name="checkInTime" type="time" label={t('yachts.departures.checkInTime')} required />
              <TextField name="checkOutTime" type="time" label={t('yachts.departures.checkOutTime')} required />
              <DatePickerField name="validFrom" label={t('yachts.departures.validFrom')} />
              <DatePickerField name="validTo" label={t('yachts.departures.validTo')} />
              <CheckboxField name="weeklyRates" label={t('yachts.departures.weeklyRates')} className="sm:col-span-2" />
              <div className="sm:col-span-2">
                <button type="submit" disabled={isSubmitting || !values.departure || values.checkInDays.length === 0} className={primaryButtonClass}>{t('yachts.departures.add')}</button>
              </div>
            </Form>
          )}
        </Formik>
      )}
    </div>
  );
};

export default YachtDepartures;
