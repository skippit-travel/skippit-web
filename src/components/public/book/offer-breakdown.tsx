import useI18n from 'i18n/use-i18n';
import { getDateRangeExclusive, parseDateOnly } from 'utils/date';
import { OfferDef } from 'utils/shapes/offer-shape';
import type * as Api from 'utils/shapes/api-types';

type Props = {
  from: string;
  to: string;
  offer: OfferDef;
  breakdown?: Api.PriceBreakdown;
  skipperOffer?: OfferDef | null;
};

type Row = { label: string; amount?: number };

const Rows = ({ rows }: { rows: Row[] }) => {
  const { formatCurrency } = useI18n();
  return rows.map((row, index) => (
    <div key={`${index}-${row.label}`} className="flex justify-between gap-4 py-1">
      <dt>{row.label}</dt>
      <dd className="shrink-0 font-semibold tabular-nums text-ink">{row.amount === undefined ? '' : formatCurrency(row.amount)}</dd>
    </div>
  ));
};

const ItemizedOffer = ({ rows, offer }: { rows: Row[]; offer: OfferDef }) => {
  const { t } = useI18n();
  return (
    <dl>
      <Rows rows={rows} />
      <Rows
        rows={[
          { label: t('OverviewOffer.skippit.fees'), amount: offer.commission },
          { label: t('OverviewOffer.vat'), amount: offer.vat },
        ]}
      />
    </dl>
  );
};

const OfferBreakdown = ({ from, to, offer, breakdown, skipperOffer }: Props) => {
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
      {skipperOffer ? (
        <div>
          {[
            { label: t('ProductSummary.yacht'), amount: offer, rows: charter },
            { label: t('ProductSummary.skipper'), amount: skipperOffer, rows: [{ label: days, amount: skipperOffer.amount }] },
          ].map(({ label, amount, rows }) => (
            <details key={label} className="py-1">
              <summary className="cursor-pointer text-ink">
                <span className="float-right font-bold tabular-nums">{formatCurrency(amount.total)}</span>
                {label}
              </summary>
              <div className="mt-1 pl-4 text-sm text-muted">
                <ItemizedOffer rows={rows} offer={amount} />
              </div>
            </details>
          ))}
          <p className="mt-3 flex justify-between gap-4 border-t border-line pt-4 text-lg font-bold text-ink">
            <span>{t('BookTrip.total')}</span>
            <span>{formatCurrency(offer.total + skipperOffer.total)}</span>
          </p>
        </div>
      ) : (
        <div>
          <ItemizedOffer rows={charter} offer={offer} />
          <dl className="mt-2 flex justify-between gap-4 border-t border-line pt-3 text-lg font-bold text-ink">
            <dt>{t('OverviewOffer.total')}</dt>
            <dd>{formatCurrency(offer.total)}</dd>
          </dl>
        </div>
      )}
      {breakdown && breakdown.included.length > 0 && (
        <p className="m-0 text-sm text-muted">
          {t('OverviewOffer.included', { extras: breakdown.included.map(extra => extra.name).join(', ') })}
        </p>
      )}
      {atBase.length > 0 && (
        <div className="rounded-control bg-tint p-4">
          <h4 className="font-bold text-ink">{t('OverviewOffer.atBase')}</h4>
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
