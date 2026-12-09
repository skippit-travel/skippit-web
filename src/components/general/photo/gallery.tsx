import Image from 'next/image';
import Lightbox from 'react-image-lightbox';
import { useState } from 'react';
import { Images } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import { ImageDef } from 'utils/shapes/general/image-shape';
import 'react-image-lightbox/style.css';

type Props = {
  images: ImageDef[];
};

const mosaicLayouts = ['', 'sm:grid-cols-2', 'sm:grid-cols-[2fr_1fr] sm:grid-rows-2', 'sm:grid-cols-[2fr_1fr] sm:grid-rows-2', 'sm:grid-cols-4 sm:grid-rows-2'];

const Gallery = ({ images }: Props) => {
  const { t } = useI18n();
  const [index, setIndex] = useState<number>();
  const shown = images.slice(0, images.length === 4 ? 3 : 5);
  if (!shown.length) return null;
  const firstTileClass = shown.length > 2 ? `sm:row-span-2 ${shown.length === 5 ? 'sm:col-span-2' : ''}` : '';

  return (
    <div className="relative">
      <div className={`grid h-64 grid-cols-1 gap-2 overflow-hidden rounded-panel sm:h-[420px] ${mosaicLayouts[shown.length - 1]}`}>
        {shown.map((image, i) => (
          <button
            key={image.original}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={t('gallery.open', { index: i + 1 })}
            className={`relative min-h-0 cursor-pointer overflow-hidden border-0 bg-tint p-0 ${i === 0 ? firstTileClass : 'max-sm:hidden'}`}
          >
            <Image src={i === 0 ? image.large : image.medium} alt="" fill sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '25vw'} className="object-cover transition-opacity hover:opacity-90" />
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
