import useI18n from 'i18n/use-i18n';
import { getDateRangeExclusive, parseDateOnly } from 'utils/date';
import { OfferDef } from 'utils/shapes/offer-shape';
import type * as Api from 'utils/shapes/api-types';

type Props = {
  from: string;
  to: string;
  offer: OfferDef;
  breakdown?: Api.PriceBreakdown;
};

type Row = { label: string; amount?: number };

const Rows = ({ rows }: { rows: Row[] }) => {
  const { formatCurrency } = useI18n();
  return rows.map((row, index) => (
    <div key={`${index}-${row.label}`} className="flex justify-between gap-4 py-1">
      <dt>{row.label}</dt>
      <dd className="m-0">{row.amount === undefined ? '' : formatCurrency(row.amount)}</dd>
    </div>
  ));
};

const OfferBreakdown = ({ from, to, offer, breakdown }: Props) => {
  const { t, formatCurrency } = useI18n();
  const euros = (cents?: number) => (cents === undefined ? undefined : cents / 100);
  const days = t('OverviewOffer.days', { smart_count: getDateRangeExclusive(parseDateOnly(from), parseDateOnly(to)).length });
  const charter: Row[] = breakdown
    ? [
      { label: days, amount: euros(breakdown.listPrice) },
      ...(breakdown.discount > 0 ? [{ label: t('OverviewOffer.discount'), amount: -breakdown.discount / 100 }] : []),
      ...breakdown.payNow.map(extra => ({ label: extra.name, amount: euros(extra.amount) })),
    ]
    : [{ label: days, amount: offer.amount }];
  const atBase: Row[] = breakdown
    ? [
      ...breakdown.atBase.map(extra => ({ label: extra.name, amount: euros(extra.amount) })),
      ...(breakdown.deposit ? [{ label: t('OverviewOffer.deposit'), amount: euros(breakdown.deposit) }] : []),
    ]
    : [];
  return (
    <div className="flex flex-col gap-4 font-sans text-[15px] text-body">
      <dl className="m-0">
        <Rows rows={charter} />
        <Rows rows={[{ label: t('OverviewOffer.skippit.fees'), amount: offer.commission }, { label: t('OverviewOffer.vat'), amount: offer.vat }]} />
        <div className="mt-2 flex justify-between gap-4 border-t border-line pt-3 font-semibold text-ink">
          <dt>{t('OverviewOffer.total')}</dt>
          <dd className="m-0">{formatCurrency(offer.total)}</dd>
        </div>
      </dl>
      {breakdown && breakdown.included.length > 0 && (
        <p className="m-0 text-sm text-muted">{t('OverviewOffer.included', { extras: breakdown.included.map(extra => extra.name).join(', ') })}</p>
      )}
      {atBase.length > 0 && (
        <div>
          <h4 className="m-0 font-semibold text-ink">{t('OverviewOffer.atBase')}</h4>
          <p className="m-0 mt-1 text-sm text-muted">{t('OverviewOffer.atBase.explanation')}</p>
          <dl className="m-0 mt-2">
            <Rows rows={atBase} />
          </dl>
        </div>
      )}
    </div>
  );
};

export default OfferBreakdown;
