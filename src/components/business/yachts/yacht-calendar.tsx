import { Form, Formik } from 'formik';
import { Trash2 } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import { parseDateOnly } from 'utils/date';
import NumberField from 'components/general/fields/number-field';
import DatePickerField from 'components/general/fields/date-picker-field';
import { iconButtonClass, primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';
import type * as Api from 'utils/shapes/api-types';

type Props = {
  yacht: Api.OwnerYachtResponse;
  editable: boolean;
  onRates: (rates: Api.OwnerRatesDto) => Promise<boolean>;
  onClearRates: (from: string, to: string) => Promise<unknown>;
  onLimits: (limits: Api.OwnerLimitsDto) => Promise<unknown>;
  onBlock: (block: Api.OwnerBlockDto) => Promise<boolean>;
  onUnblock: (blockId: number) => Promise<unknown>;
};

const optional = (value: number | '' | undefined) => (value === '' || value == null ? undefined : Number(value));

const YachtCalendar = ({ yacht, editable, onRates, onClearRates, onLimits, onBlock, onUnblock }: Props) => {
  const { t, formatDate, formatCurrency } = useI18n();
  const day = (value: string) => formatDate(parseDateOnly(value), 'd MMM yyyy');
  const range = { from: null as string | null, to: null as string | null };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h3 className="m-0 text-base font-semibold text-ink">{t('yachts.rates.title')}</h3>
        {yacht.rates.length === 0 && <p className="m-0 text-[15px] text-muted">{t('yachts.rates.empty')}</p>}
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {yacht.rates.map(rate => (
            <li key={rate.from} className="flex items-center gap-3 rounded-control bg-tint px-4 py-2 text-[15px]" data-rate={rate.amount}>
              <span className="flex-1">{t('yachts.rates.row', { from: day(rate.from), to: day(rate.to), amount: formatCurrency(rate.amount / 100) })}</span>
              {editable && (
                <button type="button" aria-label={t('yachts.rates.clear', { from: day(rate.from), to: day(rate.to) })} onClick={() => onClearRates(rate.from, rate.to)} className={`${iconButtonClass} text-danger hover:bg-danger-tint`}>
                  <Trash2 className="size-4" aria-hidden />
                </button>
              )}
            </li>
          ))}
        </ul>
        {editable && (
          <Formik
            initialValues={{ ...range, amount: '' as number | '' }}
            onSubmit={(values, { resetForm }) => {
              if (!values.from || !values.to || values.amount === '') return;
              return onRates({ from: values.from, to: values.to, amount: Math.round(Number(values.amount) * 100) }).then(saved => saved && resetForm());
            }}
          >
            {({ isSubmitting, values }) => (
              <Form className="grid items-end gap-4 sm:grid-cols-4" aria-label={t('yachts.rates.add')}>
                <DatePickerField name="from" label={t('yachts.from')} required />
                <DatePickerField name="to" label={t('yachts.to')} required />
                <NumberField name="amount" label={t('yachts.rates.amount')} min={1} required />
                <button type="submit" disabled={isSubmitting || !values.from || !values.to || values.amount === ''} className={primaryButtonClass}>{t('yachts.rates.add')}</button>
              </Form>
            )}
          </Formik>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="m-0 text-base font-semibold text-ink">{t('yachts.limits.title')}</h3>
        {editable ? (
          <Formik
            key={`${yacht.minDays ?? ''}-${yacht.maxDays ?? ''}`}
            initialValues={{ minDays: (yacht.minDays ?? '') as number | '', maxDays: (yacht.maxDays ?? '') as number | '' }}
            onSubmit={values => onLimits({ minDays: optional(values.minDays), maxDays: optional(values.maxDays) })}
          >
            {({ isSubmitting }) => (
              <Form className="grid items-end gap-4 sm:grid-cols-3" aria-label={t('yachts.limits.title')}>
                <NumberField name="minDays" label={t('yachts.limits.min')} min={1} />
                <NumberField name="maxDays" label={t('yachts.limits.max')} min={1} />
                <button type="submit" disabled={isSubmitting} className={secondaryButtonClass}>{t('yachts.save')}</button>
              </Form>
            )}
          </Formik>
        ) : (
          <p className="m-0 text-[15px] text-body">{t('yachts.limits.read', { min: yacht.minDays ?? '–', max: yacht.maxDays ?? '–' })}</p>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="m-0 text-base font-semibold text-ink">{t('yachts.blocks.title')}</h3>
        {yacht.blocks.length === 0 && <p className="m-0 text-[15px] text-muted">{t('yachts.blocks.empty')}</p>}
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {yacht.blocks.map(block => (
            <li key={block.id} className="flex items-center gap-3 rounded-control bg-tint px-4 py-2 text-[15px]" data-block={block.from}>
              <span className="flex-1">{`${day(block.from)} – ${day(block.to)}`}</span>
              {editable && (
                <button type="button" aria-label={t('yachts.blocks.remove', { from: day(block.from) })} onClick={() => onUnblock(block.id)} className={`${iconButtonClass} text-danger hover:bg-danger-tint`}>
                  <Trash2 className="size-4" aria-hidden />
                </button>
              )}
            </li>
          ))}
        </ul>
        {editable && (
          <Formik
            initialValues={range}
            onSubmit={(values, { resetForm }) => {
              if (!values.from || !values.to) return;
              return onBlock({ from: values.from, to: values.to }).then(saved => saved && resetForm());
            }}
          >
            {({ isSubmitting, values }) => (
              <Form className="grid items-end gap-4 sm:grid-cols-3" aria-label={t('yachts.blocks.add')}>
                <DatePickerField name="from" label={t('yachts.from')} required />
                <DatePickerField name="to" label={t('yachts.to')} required />
                <button type="submit" disabled={isSubmitting || !values.from || !values.to} className={secondaryButtonClass}>{t('yachts.blocks.add')}</button>
              </Form>
            )}
          </Formik>
        )}
      </div>
    </div>
  );
};

export default YachtCalendar;
