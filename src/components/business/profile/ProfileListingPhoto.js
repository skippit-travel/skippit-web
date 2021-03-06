import PropTypes from 'prop-types';
import { useDropzone } from 'react-dropzone';
import Button from 'components/general/button';
import styled from 'styled-components';

const userPlaceholder = '/img/user-placeholder-160.png';

const ContainerSC = styled.div`
  margin-bottom: ${props => props.theme.space.medium};
  display: flex;
  align-items: center;
  outline: none;
`;
const ImgSC = styled.img`
  margin-right: ${props => props.theme.space.medium};
  width: 105px;
  height: 105px;
  object-fit: cover;
  border-radius: 44px;
`;
const UploadButtonSC = styled(Button)`
`;
const DeleteButtonSC = styled(Button)`
  margin-left: ${props => props.theme.space.small};
`;

const ProfileListingPhoto = ({ value, onUpload, onDelete, t }) => {
  const { getRootProps, getInputProps, open } = useDropzone({
    onDrop: onUpload,
    onDrag: false,
    noClick: true,
    accept: ['.jpeg', '.jpg', '.png'],
  });
  return (
    <ContainerSC {...getRootProps()}>
      <input {...getInputProps()} />
      <ImgSC
        width={105}
        height={105}
        src={value ?? userPlaceholder}
        alt={t('business.listing.profile.photo.alt')}
      />
      <UploadButtonSC variant="contained" color="primary" onClick={open}>
        {t('business.listing.profile.photo.upload')}
      </UploadButtonSC>
      {
        value && (
          <DeleteButtonSC variant="contained" color="secondary" onClick={onDelete}>
            {t('business.listing.profile.photo.delete')}
          </DeleteButtonSC>
        )
      }
    </ContainerSC>
  );
};

ProfileListingPhoto.propTypes = {
  value: PropTypes.string,
  onUpload: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};
ProfileListingPhoto.defaultProps = {
  value: null,
};

export default ProfileListingPhoto;
