import { ReactNode } from 'react';
import { ChevronLeft, LucideIcon, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import { toSearchParams } from 'utils/url-helpers';
import ROUTES from 'utils/vars/routes';
import Gallery from 'components/general/photo/gallery';
import type { ImageDef } from 'utils/shapes/general/image-shape';

type Props = {
  children: ReactNode;
  type: Product;
  images?: ImageDef[];
  portrait?: string;
};

const ProductContainer = ({ children, type, images, portrait }: Props) => {
  const { t } = useI18n();
  const { from, to, guests, place } = useRouter().query;
  return (
    <div className="-mt-3">
      <Link
        href={`${ROUTES.SEARCH_BY_PRODUCT(type)}?${toSearchParams({ from, to, guests, place })}`}
        className="mb-5 inline-flex items-center gap-1 text-[15px] font-bold text-ink hover:underline"
      >
        <ChevronLeft size={17} aria-hidden="true" />
        {t(type === Product.SKIPPER ? 'home.search.skippers' : 'home.search.yachts')}
      </Link>
      {!!images?.length && <Gallery images={images} portrait={portrait} />}
      <div className="grid items-start gap-10 pb-32 lg:grid-cols-[minmax(0,1.96fr)_minmax(340px,1fr)] lg:pb-0">{children}</div>
    </div>
  );
};

type HeadingProps = {
  name: string;
  type?: string;
  location?: string;
  facts: { icon: LucideIcon; label?: string }[];
};

export const ProductHeading = ({ name, type, location, facts }: HeadingProps) => (
  <>
    {type && <p className="mb-2 text-xs font-extrabold tracking-[0.13em] text-ink/75 uppercase">{type}</p>}
    <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-[42px]/tight">{name}</h1>
    {location && (
      <p className="mt-2 flex items-center gap-1.5 text-muted">
        <MapPin size={17} aria-hidden="true" className="shrink-0" />
        {location}
      </p>
    )}
    {facts.some(fact => fact.label) && (
      <ul className={`mt-6 gap-3 text-sm font-bold text-ink sm:text-base ${facts.length === 3 ? 'grid grid-cols-3' : 'flex flex-wrap justify-between'}`}>
        {facts.map(
          ({ icon: Icon, label }) =>
            label && (
              <li key={label} className="flex flex-col gap-2">
                <Icon size={25} strokeWidth={1.6} className="text-ink/80" aria-hidden="true" />
                {label}
              </li>
            )
        )}
      </ul>
    )}
  </>
);

export default ProductContainer;
