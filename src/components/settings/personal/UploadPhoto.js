import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { useDropzone } from 'react-dropzone';
import Button from 'components/general/button';
import styled from 'styled-components';

const imagePlaceholder = '/img/image-placeholder.jpg';

const ContainerSC = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.space.xxxlarge};
  outline: none;
  ${({ theme }) => theme.media.tablet`
    flex-direction: row;
    gap: ${theme.space.medium};
  `}
`;
const ImgSC = styled.img`
  width: 105px;
  height: 105px;
  object-fit: cover;
  border-radius: 35px;
  box-shadow: 0 2px 7px rgb(0 0 0 / 15%);
`;

const UploadPhoto = ({ value, placeholder = imagePlaceholder, onUpload, onDelete }) => {
  const { t } = useI18n();
  const { getRootProps, getInputProps, open } = useDropzone({
    onDrop: onUpload,
    onDrag: false,
    noClick: true,
    multiple: false,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/pjpeg': ['.pjpeg'],
      'image/png': ['.png']
    },
  });

  return (
    <ContainerSC {...getRootProps()}>
      <input {...getInputProps()} />
      <ImgSC
        width={105}
        height={105}
        src={value ?? placeholder}
        alt={t('business.listing.profile.photo.alt')}
      />
      <Button variant="contained" color="primary" onClick={open}>
        {t('business.listing.profile.photo.upload')}
      </Button>
      {
        value && (
          <Button variant="contained" color="secondary" onClick={onDelete}>
            {t('business.listing.profile.photo.delete')}
          </Button>
        )
      }
    </ContainerSC>
  );
};

UploadPhoto.propTypes = {
  value: PropTypes.string,
  placeholder: PropTypes.string,
  onUpload: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default UploadPhoto;
