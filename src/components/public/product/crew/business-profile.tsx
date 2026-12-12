import Image from 'next/image';
import dynamic from 'next/dynamic';
import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import Link from 'next/link';
import { Paperclip, Pencil } from 'lucide-react';
import { OfferDef } from 'utils/shapes/offer-shape';
import { MeInfoDef } from 'utils/shapes/me-info-shape';
import SkipperDef from 'utils/shapes/product/skipper-def';
import { UploadType } from 'utils/vars/commons/file-vars';
import ProductMain from 'components/public/product/product-main';
import ProductAside from 'components/public/product/product-aside';
import ProductSection from 'components/public/product/product-section';
import ProductContainer from 'components/public/product/product-container';
import SkipperReviews from 'components/public/product/crew/skipper-reviews';
import { getSkipperEditUrl } from 'utils/helpers/listing/crew-helpers';
import ProductAvailabilityWidget from 'components/public/product/product-availability-widget';
import { placeLabel } from 'utils/helpers/location-helpers';
import type * as Api from 'utils/shapes/api-types';

const Gallery = dynamic(import('components/general/photo/gallery'));

type Props = {
  profile?: SkipperDef;
  reviews: Api.ReviewResponse[];
  meInfo?: MeInfoDef;
  from?: string;
  to?: string;
  departure?: string;
  guests: number | '';
  availableDates: Array<Date>;
  departures: { label: string; value: string; hint?: string }[];
  offer?: OfferDef | null;
  onBook: (offer?: OfferDef) => void;
};

const DetailList = ({ title, items }: { title: string; items: { key: string | number; label?: string }[] }) => {
  if (!items.length) return null;
  return (
    <div>
      <h3 className="m-0 mb-3 text-base font-semibold text-ink">{title}</h3>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        {items.map(item => (
          <li key={item.key} className="rounded-control bg-tint px-3 py-1.5 text-sm text-ink">{item.label}</li>
        ))}
      </ul>
    </div>
  );
};

const BusinessProfile = ({ profile, reviews, meInfo, from, to, departure, guests, availableDates, departures, offer, onBook }: Props) => {
  const { t, formatDate } = useI18n();
  const images = profile?.galleryPhotos?.filter(image => image.uploadType === UploadType.GALLERY) ?? [];

  if (!profile) return null;
  const qualifications = profile.qualifications ?? [];
  const cvUrl = profile.cv && 'url' in profile.cv ? profile.cv.url : undefined;
  const facts = [
    profile.types?.map(type => t(`BusinessProfile.type.${type}`)).join(', '),
    profile.completedTrips ? t('BusinessProfile.completedTrips', { smart_count: profile.completedTrips }) : t('BusinessProfile.newMember'),
    t('public.search.tile.member.since', { date: formatDate(new Date(profile.insertedAt), 'MMM yyyy') }),
  ].filter(Boolean);

  return (
    <ProductContainer>
      <ProductMain>
        <ProductSection>
          <div className="flex flex-wrap items-center gap-5">
            <Image
              width={112}
              height={112}
              alt=""
              src={profile.user?.photo?.small ?? '/img/user-placeholder.png'}
              className="size-20 rounded-full object-cover ring-1 ring-line sm:size-28"
            />
            <div className="min-w-0 flex-1">
              <h1 className="m-0 font-display text-4xl font-semibold tracking-tight text-ink lg:text-5xl">{profile.name}</h1>
              <p className="m-0 mt-2 text-[15px] text-muted">{facts.join(' · ')}</p>
            </div>
            {meInfo?.isOwner && (
              <Link
                href={getSkipperEditUrl(profile.id, profile.status)}
                className="flex h-10 items-center gap-2 rounded-control border border-line px-4 text-[15px] font-semibold text-ink no-underline hover:bg-tint"
              >
                <Pencil size={16} aria-hidden="true" />
                {t('BusinessProfile.edit')}
              </Link>
            )}
          </div>
        </ProductSection>

        {profile.bio && (
          <ProductSection title={t('BusinessProfile.about')}>
            <p className="m-0 text-base leading-relaxed break-words whitespace-pre-line">{profile.bio}</p>
          </ProductSection>
        )}

        {images.length > 0 && (
          <ProductSection title={t('BusinessProfile.photos')}>
            <Gallery images={images} />
          </ProductSection>
        )}

        <ProductSection>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <DetailList title={t('BusinessProfile.speaks')} items={profile.languages?.map(language => ({ key: language.id ?? '', label: t(language.code ?? '', { _: language.description ?? '' }) })) ?? []} />
            <DetailList title={t('BusinessProfile.licence-types')} items={profile.licenceTypes?.map(type => ({ key: type, label: t(type) })) ?? []} />
            <DetailList title={t('BusinessProfile.departs')} items={profile.departureAreas?.map(place => ({ key: place.ref, label: placeLabel(place) })) ?? []} />
            <DetailList title={t('BusinessProfile.cruises')} items={profile.cruisingAreas?.map(place => ({ key: place.ref, label: placeLabel(place) })) ?? []} />
          </div>
        </ProductSection>

        {(qualifications.length > 0 || cvUrl) && (
          <ProductSection title={qualifications.length > 0 ? t('BusinessProfile.qualifications') : undefined}>
            {qualifications.length > 0 && (
              <ul className="m-0 mb-5 flex list-none flex-col gap-2 p-0 text-base">
                {qualifications.map(assoc => <li key={assoc.id}>{assoc.qualification?.title ?? assoc.other}</li>)}
              </ul>
            )}
            {cvUrl && (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex h-10 items-center gap-2 rounded-control border border-line px-4 text-[15px] font-semibold text-ink no-underline hover:bg-tint"
              >
                <Paperclip size={16} aria-hidden="true" />
                {t('BusinessProfile.cv')}
              </a>
            )}
          </ProductSection>
        )}

        {reviews.length > 0 && (
          <ProductSection title={t('BusinessProfile.reviews')}>
            <SkipperReviews reviews={reviews} />
          </ProductSection>
        )}
      </ProductMain>
      <ProductAside>
        <ProductAvailabilityWidget
          type={Product.SKIPPER}
          from={from}
          to={to}
          departure={departure}
          guests={guests}
          availableDates={availableDates}
          departures={departures}
          offer={offer}
          meInfo={meInfo}
          instant={profile.requireApproval === false}
          onBook={onBook}
        />
      </ProductAside>
    </ProductContainer>
  );
};

export default BusinessProfile;
