import Image from 'next/image';
import useI18n from 'i18n/use-i18n';
import Product from 'utils/vars/product';
import Link from 'next/link';
import { Anchor, Award, CalendarDays, Languages, LucideIcon, Map, Paperclip, Pencil, Sailboat, ShipWheel } from 'lucide-react';
import { OfferDef } from 'utils/shapes/offer-shape';
import { MeInfoDef } from 'utils/shapes/me-info-shape';
import SkipperDef from 'utils/shapes/product/skipper-def';
import { UploadType } from 'utils/vars/commons/file-vars';
import ProductMain from 'components/public/product/product-main';
import ProductAside from 'components/public/product/product-aside';
import ProductSection from 'components/public/product/product-section';
import ProductContainer, { ProductHeading } from 'components/public/product/product-container';
import SkipperReviews from 'components/public/product/crew/skipper-reviews';
import { getSkipperEditUrl } from 'utils/helpers/listing/crew-helpers';
import ProductAvailabilityWidget from 'components/public/product/product-availability-widget';
import { getUserPlaceholderImage } from 'utils/media-utils';
import { placeLabel } from 'utils/helpers/location-helpers';
import type * as Api from 'utils/shapes/api-types';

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

const DetailList = ({ title, items, icon: Icon }: { title: string; items?: string[]; icon: LucideIcon }) => {
  if (!items?.length) return null;
  return (
    <div className="flex items-start gap-4">
      <Icon className="mt-0.5 shrink-0 text-ink/80" size={23} strokeWidth={1.6} aria-hidden="true" />
      <div>
        <h3 className="font-bold text-ink">{title}</h3>
        <ul className="mt-1 flex flex-wrap gap-x-2 text-muted">
          {items.map(item => (
            <li key={item} className="not-first:before:mr-2 not-first:before:content-['·']">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const BusinessProfile = ({ profile, reviews, meInfo, from, to, departure, guests, availableDates, departures, offer, onBook }: Props) => {
  const { t, formatDate } = useI18n();
  const images = profile?.galleryPhotos?.filter(image => image.uploadType === UploadType.GALLERY) ?? [];

  if (!profile) return null;
  const qualifications = profile.qualifications ?? [];
  const cvUrl = profile.cv && ('url' in profile.cv ? profile.cv.url : 'original' in profile.cv ? profile.cv.original : undefined);
  const placeholder = getUserPlaceholderImage();
  const photo = profile.user.photo ?? placeholder;
  const portrait = images.length && photo.large !== placeholder.large ? photo.large : undefined;
  const languages = profile.languages?.map(language => t(language.code ?? '', { _: language.description ?? '' })).filter(Boolean);
  const locations = new Set(profile.departureAreas?.map(area => area.ancestors[0] ?? area.name));
  const licences = profile.licenceTypes?.map(type => t(type));
  const facts = [
    {
      icon: Sailboat,
      label: profile.completedTrips
        ? t('BusinessProfile.completedTrips', { smart_count: profile.completedTrips })
        : t('BusinessProfile.newMember'),
    },
    { icon: CalendarDays, label: t('public.search.tile.member.since', { date: formatDate(new Date(profile.insertedAt), 'MMM yyyy') }) },
    { icon: Languages, label: languages?.join(', ') },
  ];

  return (
    <ProductContainer type={Product.SKIPPER} images={images} portrait={portrait}>
      <ProductMain>
        <ProductSection>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-4 empty:hidden">
            {!portrait && (
              <Image
                width={112}
                height={112}
                alt=""
                src={photo.medium ?? placeholder.medium}
                className="mb-2 size-24 rounded-full object-cover ring-1 ring-line sm:size-28"
              />
            )}
            {meInfo?.isOwner && (
              <Link
                href={getSkipperEditUrl(profile.id, profile.status)}
                className="flex h-10 items-center gap-2 rounded-control border border-line px-4 text-[15px] font-semibold text-ink hover:bg-tint"
              >
                <Pencil size={16} aria-hidden="true" />
                {t('BusinessProfile.edit')}
              </Link>
            )}
          </div>
          <ProductHeading
            name={profile.name}
            type={profile.types?.map(type => t(`BusinessProfile.type.${type}`)).join(' / ')}
            location={[...locations].join(' · ')}
            facts={facts}
          />
          {profile.bio && (
            <>
              <h2 className="sr-only">{t('BusinessProfile.about')}</h2>
              <p className="mt-6 text-base leading-relaxed whitespace-pre-line sm:text-lg">{profile.bio}</p>
            </>
          )}
        </ProductSection>

        {(!!profile.departureAreas?.length || !!profile.cruisingAreas?.length) && (
          <ProductSection title={t('BusinessProfile.sailing')}>
            <div className="grid gap-5 rounded-2xl bg-tint/70 p-5 sm:grid-cols-2 sm:p-6">
              <DetailList icon={Anchor} title={t('BusinessProfile.departs')} items={profile.departureAreas?.map(placeLabel)} />
              <DetailList icon={Map} title={t('BusinessProfile.cruises')} items={profile.cruisingAreas?.map(placeLabel)} />
            </div>
          </ProductSection>
        )}

        {(!!licences?.length || !!languages?.length || qualifications.length > 0 || cvUrl) && (
          <ProductSection title={t('BusinessProfile.experience')}>
            <div className="grid gap-6">
              <DetailList icon={ShipWheel} title={t('BusinessProfile.licence-types')} items={licences} />
              <DetailList
                icon={Award}
                title={t('BusinessProfile.qualifications')}
                items={qualifications.map(item => item.qualification?.title ?? item.other ?? '').filter(Boolean)}
              />
              <DetailList icon={Languages} title={t('BusinessProfile.speaks')} items={languages} />
              {cvUrl && (
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex w-fit items-center gap-2 rounded-control border border-line px-4 py-2.5 text-[15px] font-bold text-ink hover:bg-tint"
                >
                  <Paperclip size={16} aria-hidden="true" />
                  {t('BusinessProfile.cv')}
                </a>
              )}
            </div>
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
