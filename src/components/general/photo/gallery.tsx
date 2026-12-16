import Image from 'next/image';
import Lightbox from 'react-image-lightbox';
import { useState } from 'react';
import { Images } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import { ImageDef } from 'utils/shapes/general/image-shape';
import 'react-image-lightbox/style.css';

type Props = {
  images: ImageDef[];
  portrait?: string;
};

const Gallery = ({ images, portrait }: Props) => {
  const { t } = useI18n();
  const [index, setIndex] = useState<number>();
  const shown = images.slice(0, portrait ? 1 : images.length === 4 ? 3 : 5);
  if (!shown.length) return null;
  const layout = portrait
    ? 'grid-cols-2 sm:grid-cols-[1fr_1.62fr]'
    : ({ 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-[2.4fr_1fr_1fr]', 5: 'sm:grid-cols-4 sm:grid-rows-2' }[shown.length] ?? '');
  const firstTileClass = shown.length === 5 ? 'sm:row-span-2 sm:col-span-2' : '';

  return (
    <div className="relative mb-6 sm:mb-8">
      <div className={`grid h-56 gap-2 overflow-hidden rounded-2xl sm:h-80 ${layout}`}>
        {portrait && (
          <div className="relative bg-tint">
            <Image src={portrait} alt="" fill priority sizes="(min-width: 1240px) 440px, 42vw" className="object-cover object-[50%_38%]" />
          </div>
        )}
        {shown.map((image, i) => (
          <button
            key={image.original}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={t('gallery.open', { index: i + 1 })}
            className={`relative min-h-0 cursor-pointer overflow-hidden border-0 bg-tint p-0 ${i === 0 ? firstTileClass : 'max-sm:hidden'}`}
          >
            <Image
              src={i === 0 ? image.large : image.medium}
              alt={image.alt ?? ''}
              fill
              priority={i === 0}
              sizes={i === 0 ? (shown.length === 1 && !portrait ? '100vw' : '(min-width: 640px) 60vw, 100vw') : '25vw'}
              className="object-cover transition-opacity hover:opacity-90"
            />
          </button>
        ))}
      </div>
      {images.length > 1 && (
        <button
          type="button"
          onClick={() => setIndex(0)}
          className="absolute right-3 bottom-3 flex h-9 cursor-pointer items-center gap-2 rounded-control border border-line bg-white px-3 font-sans text-sm font-semibold text-ink shadow-raised hover:bg-tint"
        >
          <Images size={16} aria-hidden="true" />
          {t('gallery.show.all', { smart_count: images.length })}
        </button>
      )}

      {index !== undefined && (
        <Lightbox
          reactModalProps={{ bodyOpenClassName: 'overflow-hidden' }}
          enableZoom={false}
          imagePadding={70}
          mainSrc={images[index].original}
          nextSrc={images[(index + 1) % images.length].original}
          prevSrc={images[(index + images.length - 1) % images.length].original}
          onCloseRequest={() => setIndex(undefined)}
          onMovePrevRequest={() => setIndex((index + images.length - 1) % images.length)}
          onMoveNextRequest={() => setIndex((index + 1) % images.length)}
        />
      )}
    </div>
  );
};

export default Gallery;
