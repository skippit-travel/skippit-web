import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';
import Product from 'utils/vars/product';
import type Option from 'utils/types/option';

const MARINA_PHOTOS: Record<string, string> = {};

type Props = {
  locations: Option[];
};

const MarinaTiles = ({ locations }: Props) => {
  const { t } = useI18n();
  const withPhotosFirst = [...locations].sort((a, b) => Number(b.value in MARINA_PHOTOS) - Number(a.value in MARINA_PHOTOS));
  const mosaic = !!withPhotosFirst.length && withPhotosFirst[0].value in MARINA_PHOTOS;
  const featured = withPhotosFirst.slice(0, mosaic ? 5 : 6);
  if (!featured.length) return null;
  return (
    <section className="mx-auto w-full max-w-page px-4 pt-12 sm:px-6 lg:px-12 lg:pt-16">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-12">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink lg:text-4xl">{t('home.marinas.title')}</h2>
        <p className="max-w-md text-muted">{t('home.marinas.text')}</p>
      </div>
      <ul className={`grid grid-cols-2 gap-3 ${mosaic ? 'auto-rows-[160px] md:auto-rows-[200px] lg:grid-cols-4' : 'md:grid-cols-3'}`}>
        {featured.map((location, index) => {
          const photo = MARINA_PHOTOS[location.value];
          const large = mosaic && index === 0;
          return (
            <li key={location.value} className={large ? 'col-span-2 row-span-2' : ''}>
              <Link
                href={{ pathname: ROUTES.SEARCH_BY_PRODUCT(Product.SKIPPER), query: { locations: location.value } }}
                className={`group relative flex h-full overflow-hidden rounded-panel no-underline ${
                  photo ? 'items-end bg-ink p-5' : 'min-h-28 flex-col justify-between gap-6 bg-tint p-5 hover:bg-tint-strong'
                }`}
              >
                {photo ? (
                  <>
                    <Image src={photo} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                  </>
                ) : (
                  <MapPin className="size-5 text-primary" aria-hidden />
                )}
                <span className={`relative font-display font-semibold tracking-tight ${large ? 'text-3xl' : 'text-xl'} ${photo ? 'text-white' : 'text-ink'}`}>
                  {location.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default MarinaTiles;
