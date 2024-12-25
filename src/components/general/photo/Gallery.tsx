import Image from 'next/image';
import Lightbox from 'react-image-lightbox';
import ScreenSize from 'utils/media-queries';
import Masonry from 'components/general/Masonry';
import { useEffect, useMemo, useReducer } from 'react';
import useWindowSize from 'hooks/general/useWindowSize';
import { ImageDef } from 'utils/shapes/general/ImageShape';
import 'react-image-lightbox/style.css';
import styles from 'components/general/photo/Gallery.module.css';

const InitialState = {
  index: 0,
  isOpen: false,
};

function reducer(state: any, action: { type: string; payload?: any }) {
  switch (action.type) {
    case 'open':
      return action.payload;
    case 'close':
      return InitialState;
    case 'index':
      return { ...state, index: action.payload };
    default:
      return state;
  }
}

type Props = {
  images: ImageDef[];
};

const Gallery = ({ images }: Props) => {
  const [{ index, isOpen }, dispatch] = useReducer(reducer, InitialState);
  const { width } = useWindowSize();
  const columns = useMemo(() => (width >= ScreenSize.laptop.width ? 3 : 2), [width]);
  const open = (openIndex: number) => () => dispatch({ type: 'open', payload: { index: openIndex, isOpen: true } });
  const goTo = (gotoIndex: number) => () => dispatch({ type: 'index', payload: gotoIndex });

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
  }, [isOpen]);

  return (
    <div className={styles.container}>
      <Masonry columns={columns} forceHeight>
        {images.map((image, i) => (
          <button key={image.original} type="button" onClick={open(i)} className={styles.imageButton}>
            <Image width={200} height={200} alt="" src={image.medium} className={styles.image} />
          </button>
        ))}
      </Masonry>

      {isOpen && (
        <Lightbox
          enableZoom={false}
          imagePadding={70}
          mainSrc={images[index].original}
          nextSrc={images[(index + 1) % images.length].original}
          prevSrc={images[(index + images.length - 1) % images.length].original}
          onCloseRequest={() => dispatch({ type: 'close' })}
          onMovePrevRequest={goTo((index + images.length - 1) % images.length)}
          onMoveNextRequest={goTo((index + 1) % images.length)}
        />
      )}
    </div>
  );
};

export default Gallery;
