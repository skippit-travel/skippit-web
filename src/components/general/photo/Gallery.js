import PropTypes from 'prop-types';
import { useEffect, useMemo, useReducer } from 'react';
import Lightbox from 'react-image-lightbox';
import { ScreenSize } from 'utils/media-queries';
import ImageShape from 'utils/shapes/general/ImageShape';
import useWindowSize from 'hooks/general/useWindowSize';
import Masonry from 'components/general/Masonry';
import styled from 'styled-components';
import 'react-image-lightbox/style.css';

const ContainerSC = styled.div`
  height: ${({ height }) => `${height}px`};
  box-shadow: 0 2px 7px rgba(0, 0, 0, .15);
  border-radius: ${({ theme }) => theme.border.radius.primary};
  overflow: hidden;
`;
const ImageButtonSC = styled.button`
  width: 100%;
  height: 100%;
  cursor: pointer;
`;
const ImageSC = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const InitialState = {
  index: 0,
  isOpen: false,
};

function reducer(state, action) {
  switch (action.type) {
    case 'open': return action.payload;
    case 'close': return InitialState;
    case 'index': return { ...state, index: action.payload };
    default: return state;
  }
}

const Gallery = ({ height = 400, images }) => {
  const [{ index, isOpen }, dispatch] = useReducer(reducer, InitialState);
  const { width } = useWindowSize();
  const columns = useMemo(() => (width >= ScreenSize.laptop.width ? 3 : 2), [width]);
  const open = openIndex => () => dispatch({ type: 'open', payload: { index: openIndex, isOpen: true } });
  const goTo = gotoIndex => () => dispatch({ type: 'index', payload: gotoIndex });

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
  }, [isOpen]);

  console.log(images)

  return (
    <ContainerSC height={height}>
      <Masonry columns={columns} forceHeight>
        {
          images.map((image, i) => (
            <ImageButtonSC
              key={image.original}
              type="button"
              onClick={open(i)}
            >
              <ImageSC
                width={200}
                alt=""
                src={image.medium}
              />
            </ImageButtonSC>
          ))
        }
      </Masonry>

      {
        isOpen && (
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
        )
      }
    </ContainerSC>
  );
};

Gallery.propTypes = {
  height: PropTypes.number,
  images: PropTypes.arrayOf(ImageShape).isRequired,
};

export default Gallery;
