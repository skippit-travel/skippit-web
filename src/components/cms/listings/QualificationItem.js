import { useState } from 'react';
import PropTypes from 'prop-types';
import Lightbox from 'react-image-lightbox';
import { PhotoIcon } from 'components/general/icons';
import ImageShape from 'utils/shapes/general/ImageShape';
import styles from 'components/cms/listings/QualificationItem.module.css';

const QualificationItem = ({ image, title }) => {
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
          // nextSrc={galleryPhotos[(isGalleryOpen + 1) % galleryPhotos.length].original}
          // prevSrc={galleryPhotos[(isGalleryOpen + galleryPhotos.length - 1) % galleryPhotos.length].original}
          onCloseRequest={() => setIsOpen(false)}
          // onMovePrevRequest={() => setIsGalleryOpen((isGalleryOpen + galleryPhotos.length - 1) % galleryPhotos.length)}
          // onMoveNextRequest={() => setIsGalleryOpen((isGalleryOpen + 1) % galleryPhotos.length)}
        />
      )}
    </span>
  );
};

QualificationItem.propTypes = {
  image: ImageShape.isRequired,
  title: PropTypes.string.isRequired,
};

export default QualificationItem;
