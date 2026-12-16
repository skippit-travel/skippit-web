import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Camera } from 'lucide-react';
import PlacePicker from 'components/general/places/place-picker';
import { useFeaturedPlaces } from 'hooks/use-place-search';
import { useSearch } from 'hooks/search-hooks';
import useI18n from 'i18n/use-i18n';
import type Product from 'utils/vars/product';
import ROUTES from 'utils/vars/routes';

const photos = [
  {
    names: ['Santorini', 'Σαντορίνη'],
    image: 'santorini',
    author: 'Giles Laurent',
    source: 'https://commons.wikimedia.org/wiki/File:1000_Three_domes_of_Oia_in_Santorini_Photo_by_Giles_Laurent.jpg',
    license: 'CC BY-SA 4.0',
    url: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    names: ['Corfu', 'Κέρκυρα'],
    image: 'corfu',
    author: 'Hagai Agmon-Snir',
    source: 'https://commons.wikimedia.org/wiki/File:PalaiokastritsaCorfuJuly152022.jpg',
    license: 'CC BY-SA 4.0',
    url: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    names: ['Rhodes', 'Ρόδος'],
    image: 'rhodes',
    author: 'dronepicr',
    source: 'https://commons.wikimedia.org/wiki/File:Aerial_view_of_Lindos,_Rhodes,_Greece_(51698815608).jpg',
    license: 'CC BY 2.0',
    url: 'https://creativecommons.org/licenses/by/2.0/',
  },
  {
    names: ['Lavrion, main port'],
    image: 'lavrion',
    author: 'FocalPoint',
    source: 'https://commons.wikimedia.org/wiki/File:Lavrion_from_the_sea_201808.jpg',
    license: 'CC BY-SA 4.0',
    url: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    names: ['Lefkas, D-Marin', 'Lefkas Marina', 'Μαρίνα Λευκάδας'],
    image: 'lefkas',
    author: 'Jean Housen',
    source: 'https://commons.wikimedia.org/wiki/File:20140412_lefkada085.JPG',
    license: 'CC BY-SA 3.0',
    url: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
];

export default function SailingAreas({ product }: { product: Product }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const search = useSearch(product);
  const places = useFeaturedPlaces(product);
  if (!places.length) return null;

  const featured = photos
    .flatMap(photo => {
      const place = places.find(item => photo.names.includes(item.name));
      return place ? [{ place, photo }] : [];
    })
    .slice(0, 3);
  const cards = featured.length ? featured : places.slice(0, 3).map(place => ({ place, photo: null }));

  return (
    <section className="mx-auto w-full max-w-page px-4 pt-12 sm:px-6 lg:px-12 lg:pt-16">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-3">
        <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-3xl">{t('home.marinas.title')}</h2>
        <PlacePicker product={product} open={open} onOpenChange={setOpen} onChange={place => search({ place: place?.ref })}>
          <button
            type="button"
            className="flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-bold text-ink hover:text-primary sm:text-base"
          >
            {t('home.marinas.all')}
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </PlacePicker>
      </div>
      <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto sm:gap-6">
        {cards.map(({ place, photo }) => (
          <li key={place.ref} className="min-w-[78%] flex-1 snap-start last:snap-end only:min-w-full sm:min-w-0">
            <Link
              href={{ pathname: ROUTES.SEARCH_BY_PRODUCT(product), query: { place: place.ref } }}
              aria-label={t(`home.marinas.link.${product}.label`, { place: place.name })}
              className="group block rounded-2xl pb-1 text-ink hover:text-primary focus-visible:-outline-offset-2"
            >
              {photo && (
                <div className="relative mb-3 aspect-[3/2] max-h-72 w-full overflow-hidden rounded-2xl bg-tint">
                  <Image
                    src={`/img/destinations/${photo.image}.webp`}
                    alt=""
                    fill
                    sizes={`(max-width: 639px) 85vw, (max-width: 1240px) ${100 / cards.length}vw, ${1152 / cards.length}px`}
                    className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex items-center justify-between gap-2 font-display text-xl font-bold tracking-tight">
                <span>{place.name}</span>
                <ArrowRight className="size-5 shrink-0" aria-hidden />
              </div>
              <span className="mt-1 block text-sm text-muted">
                {place.kind === 'DEPARTURE_POINT' ? place.ancestors.at(-1) : place.ancestors[0]}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {featured.length > 0 && (
        <details className="mt-2 text-xs text-muted">
          <summary className="flex min-h-8 w-fit cursor-pointer items-center gap-1.5 hover:text-ink">
            <Camera className="size-3.5" aria-hidden />
            {t('home.marinas.credits')}
          </summary>
          <p className="mt-2">{t('home.marinas.source')}</p>
          {featured.map(({ place, photo }) => (
            <p key={place.ref} className="mt-1">
              {place.name} ·{' '}
              <a className="underline" href={photo.source}>
                {photo.author}
              </a>{' '}
              ·{' '}
              <a className="underline" href={photo.url}>
                {photo.license}
              </a>
            </p>
          ))}
        </details>
      )}
    </section>
  );
}
