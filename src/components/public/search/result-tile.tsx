import { ArrowRight } from 'lucide-react';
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
  trips?: string;
  offer?: OfferDef | null;
  priceBasis?: Api.PriceBasis;
  stay?: { nights: number; offer: OfferDef };
};

const ResultTile = ({ href, photo, name, details, trips, offer, priceBasis = 'TRIP', stay }: Props) => {
  const { t, formatCurrency } = useI18n();
  const money = (amount: number) => formatCurrency(amount, { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 });
  return (
    <Link href={href} className="group min-w-0 text-ink no-underline">
      <div className={`relative overflow-hidden rounded-panel bg-tint ${trips ? 'aspect-[1.08]' : 'aspect-[1.6]'}`}>
        <Image
          src={photo}
          alt=""
          fill
          sizes="(min-width: 1240px) 368px, (min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
          className={`object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03] ${trips ? 'object-[center_40%]' : ''}`}
        />
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <h2 className={`truncate font-display font-semibold tracking-tight group-hover:text-primary ${trips ? 'text-2xl' : 'text-xl'}`}>
          {name}
        </h2>
        {trips ? <span className="shrink-0 text-sm text-muted">{trips}</span> : <ArrowRight className="size-5 shrink-0" aria-hidden />}
      </div>
      {details && <p className="mt-1 text-[15px] text-muted">{details}</p>}
      {offer && (
        <p className={`text-sm text-muted ${trips ? 'mt-3 border-t border-line pt-2' : 'mt-1'}`}>
          {priceBasis !== 'TRIP' && <span className="mr-1">{t('public.search.tile.from')}</span>}
          <strong className="mr-1 text-xl font-extrabold tracking-tight text-ink">{money(offer.total)}</strong>
          {t(`public.search.tile.basis.${priceBasis}`)}
          {stay && (
            <span className="block">{t('public.search.tile.stay', { smart_count: stay.nights, total: money(stay.offer.total) })}</span>
          )}
        </p>
      )}
    </Link>
  );
};

export default ResultTile;
