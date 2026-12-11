import useI18n from 'i18n/use-i18n';
import { getDateRangeExclusive, parseDateOnly } from 'utils/date';
import { OfferDef } from 'utils/shapes/offer-shape';
import { formatCurrency } from 'utils/helpers/locale-helpers';

type Props = {
  from: string;
  to: string;
  offer: OfferDef;
};

const OfferBreakdown = ({ from, to, offer }: Props) => {
  const { t } = useI18n();
  const rows = [
    { label: t('OverviewOffer.days', { smart_count: getDateRangeExclusive(parseDateOnly(from), parseDateOnly(to)).length }), amount: offer.amount },
    { label: t('OverviewOffer.skippit.fees'), amount: offer.commission },
    { label: t('OverviewOffer.vat'), amount: offer.vat },
  ];
  return (
    <dl className="m-0 font-sans text-[15px] text-body">
      {rows.map(row => (
        <div key={row.label} className="flex justify-between gap-4 py-1">
          <dt>{row.label}</dt>
          <dd className="m-0">{formatCurrency(row.amount)}</dd>
        </div>
      ))}
      <div className="mt-2 flex justify-between gap-4 border-t border-line pt-3 font-semibold text-ink">
        <dt>{t('OverviewOffer.total')}</dt>
        <dd className="m-0">{formatCurrency(offer.total)}</dd>
      </div>
    </dl>
  );
};

export default OfferBreakdown;
