import PropTypes from 'prop-types';
import { useDropzone } from 'react-dropzone';
import { SIZE, getImageUrl } from 'utils/media-utils';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/AddCircleOutline';
import styled from 'styled-components';

const GallerySC = styled.div`
  display: grid;
  grid-gap: ${({ theme }) => theme.space.small};
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
`;
const GalleryPhotoSC = styled.div`
  width: 100%;
  position: relative;
  aspect-ratio: 1/1;
`;
const GalleryImgSC = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.border.radius.primary};
  box-shadow: 0 4px 4px rgba(0, 0, 0, 0.1), 0 4px 18px rgba(0, 0, 0, 0.2);
`;
const AddSC = styled.div`
  height: 98%;
  aspect-ratio: 1/1;
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: ${({ theme }) => theme.space.xsmall};
  text-align: center;
  border: 2px dashed ${({ theme }) => theme.border.color.primary};
  border-radius: ${({ theme }) => theme.border.radius.primary};
  cursor: pointer;
`;
const DeleteSC = styled.button`
  width: 22px;
  height: 22px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  top: -8px;
  right: -8px;
  background: black;
  border-radius: 50%;
  box-shadow: 0 4px 4px rgba(0, 0, 0, 0.1), 0 16px 28px rgba(0, 0, 0, 0.2);
  cursor: pointer;
`;
const DeleteIconSC = styled(CloseIcon)`
  && {
    color: white;
    font-size: 18px;
  }
`;

const UploadGallery = ({ values, onUpload, onDelete, disableEditing, t }) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/pjpeg': ['.pjpeg'],
      'image/png': ['.png']
    },
    onDrop: onUpload,
  });
  return (
    <GallerySC>
      {
        values.map(photo => (
          <GalleryPhotoSC key={photo.id}>
            <GalleryImgSC
              alt={photo.alt}
              src={getImageUrl(photo.filename, SIZE.small)}
            />
            {
              !disableEditing && (
                <DeleteSC
                  type="button"
                  onClick={() => onDelete(photo.id)}
                >
                  <DeleteIconSC />
                </DeleteSC>
              )
            }
          </GalleryPhotoSC>
        ))
      }
      {
        !disableEditing && (
          <AddSC {...getRootProps()}>
            <input {...getInputProps()} />
            <AddIcon />
            {t('general.upload.gallery.add')}
          </AddSC>
        )
      }
    </GallerySC>
  );
};

UploadGallery.propTypes = {
  values: PropTypes.array.isRequired,
  onUpload: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  disableEditing: PropTypes.bool,
  t: PropTypes.func.isRequired,
};

UploadGallery.defaultProps = {
  disableEditing: false,
};

export default UploadGallery;
