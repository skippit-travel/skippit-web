import Image from 'next/image';
import { useState } from 'react';
import Lightbox from 'react-image-lightbox';
import useI18n from 'i18n/use-i18n';
import type { ImageDef } from 'utils/shapes/general/image-shape';

type Props = { title: string; photos: ImageDef[] };

const PhotoStrip = ({ title, photos }: Props) => {
  const { t } = useI18n();
  const [index, setIndex] = useState(-1);
  if (!photos.length) return null;
  const at = (offset: number) => (index + offset + photos.length) % photos.length;
  return (
    <div className="flex flex-col gap-3">
      <h3 className="m-0 text-sm font-medium text-muted">{title}</h3>
      <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
        {photos.map((photo, photoIndex) => (
          <li key={photo.id}>
            <button
              type="button"
              onClick={() => setIndex(photoIndex)}
              aria-label={t('AdminSkipperListing.openPhoto', { name: title, index: photoIndex + 1 })}
              className="block size-36 cursor-pointer overflow-hidden rounded-control border-0 bg-tint p-0"
            >
              <Image width={144} height={144} src={photo.small} alt="" className="size-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
      {index > -1 && (
        <Lightbox
          enableZoom={false}
          imagePadding={70}
          mainSrc={photos[index].original}
          {...(photos.length > 1 && {
            nextSrc: photos[at(1)].original,
            prevSrc: photos[at(-1)].original,
            onMoveNextRequest: () => setIndex(at(1)),
            onMovePrevRequest: () => setIndex(at(-1)),
          })}
          onCloseRequest={() => setIndex(-1)}
        />
      )}
    </div>
  );
};

export default PhotoStrip;
