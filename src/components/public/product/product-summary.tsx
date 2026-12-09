import Image from 'next/image';
import Link from 'next/link';
import useI18n from 'i18n/use-i18n';
import { getProductThumbnail } from 'utils/media-utils';
import type { SkipperTeaserDef } from 'utils/shapes/product/skipper-def';
import type { YachtTeaserDef } from 'utils/shapes/product/yacht-shape';

type Props = { product: SkipperTeaserDef | YachtTeaserDef; href: string };

const ProductSummary = ({ product, href }: Props) => {
  const { t } = useI18n();
  const isSkipper = 'user' in product;
  const details = isSkipper
    ? [t('ProductSummary.skipper'), product.completedTrips ? t('BusinessProfileTeaser.completedTrips', { smart_count: product.completedTrips }) : t('BusinessProfileTeaser.newMember')].join(' · ')
    : t('ProductSummary.yacht');
  return (
    <Link href={href} target="_blank" className="group flex items-center gap-4 text-body no-underline">
      <span className="relative size-16 shrink-0 overflow-hidden rounded-control bg-tint">
        <Image src={getProductThumbnail(product)} alt="" fill sizes="64px" className="object-cover" />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-display text-lg font-semibold tracking-tight text-ink group-hover:underline">{product.name}</span>
        <span className="block text-sm text-muted">{details}</span>
      </span>
    </Link>
  );
};

export default ProductSummary;
