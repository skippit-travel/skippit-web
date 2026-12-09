import { useState } from 'react';
import Lightbox from 'react-image-lightbox';
import { Image as ImageIcon } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import type { ImageUrls } from 'utils/shapes/general/image-shape';

type Props = { image: ImageUrls; title: string };

const QualificationItem = ({ image, title }: Props) => {
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <li className="flex items-center gap-2">
      <span>{title}</span>
      {image && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={t('AdminSkipperListing.viewPhoto', { name: title })}
          className="flex size-8 cursor-pointer items-center justify-center rounded-control border-0 bg-transparent text-primary hover:bg-tint"
        >
          <ImageIcon className="size-4" aria-hidden />
        </button>
      )}
      {isOpen && <Lightbox enableZoom={false} imagePadding={70} mainSrc={image.original} onCloseRequest={() => setIsOpen(false)} />}
    </li>
  );
};

export default QualificationItem;
