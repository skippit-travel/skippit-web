import PropTypes from 'prop-types';
import { SIZE, getImageUrl } from 'utils/file-utils';
import DeleteIcon from '@material-ui/icons/Delete';
import styled from 'styled-components';

const GallerySC = styled.div`
  margin-top: 40px;
  display: grid;
  grid-gap: 10px;
  grid-template-columns: repeat(4, 1fr);
`;
const GalleryPhotoSC = styled.div`
  width: 100%;
  height: 200px;
  position: relative;
`;
const GalleryImgSC = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
const DeleteSC = styled.button`
  position: absolute !important;
  top: 5px !important;
  right: 5px !important;
  color: ${({ theme }) => theme.palette.error.main};
  cursor: pointer;
`;

const UploadGallery = ({ photos, onDelete }) => (
  <GallerySC>
    {
      photos && photos.length > 0 && (
        photos.map(photo => (
          <GalleryPhotoSC key={photo.id}>
            <GalleryImgSC
              alt={photo.alt}
              src={getImageUrl(photo.filename, SIZE.SMALL)}
            />
            <DeleteSC
              type="button"
              onClick={() => onDelete(photo.id)}
            >
              <DeleteIcon />
            </DeleteSC>
          </GalleryPhotoSC>
        ))
      )
    }
  </GallerySC>
);

UploadGallery.propTypes = {
  photos: PropTypes.array.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default UploadGallery;
