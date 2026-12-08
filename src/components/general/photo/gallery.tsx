import Image from 'next/image';
import Lightbox from 'react-image-lightbox';
import Masonry from 'components/general/masonry';
import { useState } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { ImageDef } from 'utils/shapes/general/image-shape';
import 'react-image-lightbox/style.css';
import styles from 'components/general/photo/gallery.module.scss';

type Props = {
  images: ImageDef[];
};

const Gallery = ({ images }: Props) => {
  const [index, setIndex] = useState<number>();
  const columns = useMediaQuery('(min-width: 992px)') ? 3 : 2;

  return (
    <div className={styles.container}>
      <Masonry columns={columns} forceHeight>
        {images.map((image, i) => (
          <button key={image.original} type="button" onClick={() => setIndex(i)} className={styles.imageButton}>
            <Image width={200} height={200} alt="" src={image.medium} className={styles.image} />
          </button>
        ))}
      </Masonry>

      {index !== undefined && (
        <Lightbox
          reactModalProps={{ bodyOpenClassName: styles.lightboxOpen }}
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
