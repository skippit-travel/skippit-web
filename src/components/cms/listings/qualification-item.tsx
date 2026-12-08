import { useState } from 'react';
import Lightbox from 'react-image-lightbox';
import PhotoIcon from '@mui/icons-material/Photo';
import type { ImageUrls } from 'utils/shapes/general/image-shape';
import styles from 'components/cms/listings/qualification-item.module.scss';

type Props = { image: ImageUrls; title: string };

const QualificationItem = ({ image, title }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <span className={styles.item}>
      <button type="button" onClick={() => setIsOpen(true)} className={styles.button}>
        <PhotoIcon />
      </button>
      {title}
      {isOpen && (
        <Lightbox
          enableZoom={false}
          imagePadding={70}
          mainSrc={image.original}
          onCloseRequest={() => setIsOpen(false)}
        />
      )}
    </span>
  );
};


export default QualificationItem;
