import Image from 'next/image';
import Link from 'next/link';
import { ReactNode } from 'react';
import useI18n from 'i18n/use-i18n';
import { OfferDef } from 'utils/shapes/offer-shape';
import type * as Api from 'utils/shapes/api-types';

type Props = {
  href: string;
  photo: string;
  name: string;
  details?: ReactNode;
  offer?: OfferDef | null;
  priceBasis?: Api.PriceBasis;
  stay?: { nights: number; offer: OfferDef };
};

const ResultTile = ({ href, photo, name, details, offer, priceBasis = 'TRIP', stay }: Props) => {
  const { t, formatCurrency } = useI18n();
  return (
    <Link href={href} className="group flex flex-col text-body no-underline">
      <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-tint">
        <Image src={photo} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
      </div>
      <div className="mt-3 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="m-0 truncate font-display text-xl font-semibold tracking-tight text-ink">{name}</h2>
          {details && <p className="m-0 mt-1 text-sm text-muted">{details}</p>}
        </div>
        {offer && (
          <p className="m-0 shrink-0 text-right">
            {priceBasis !== 'TRIP' && <span className="block text-xs text-muted">{t('public.search.tile.from')}</span>}
            <span className="block text-lg font-semibold text-ink">{formatCurrency(offer.total)}</span>
            <span className="block text-xs text-muted">{t(`public.search.tile.basis.${priceBasis}`)}</span>
            {stay && <span className="block text-xs text-muted">{t('public.search.tile.stay', { smart_count: stay.nights, total: formatCurrency(stay.offer.total) })}</span>}
          </p>
        )}
      </div>
    </Link>
  );
};

export default ResultTile;
