import PropTypes from 'prop-types';
import { useDropzone } from 'react-dropzone';
import Button from 'components/general/button';
import styled from 'styled-components';

const userPlaceholder = '/public/img/user-placeholder.png';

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
  const { getRootProps, getInputProps, open } = useDropzone({ onDrop: onUpload, onDrag: false, noClick: true, accept: ['.jpeg', '.jpg'] });
  return (
    <ContainerSC {...getRootProps()}>
      <input {...getInputProps()} />
      <ImgSC
        width={105}
        height={105}
        // layout="fill"
        src={value ?? userPlaceholder}
        alt={t('business.listing.profile.photo.alt')}
      />
      <UploadButtonSC variant="contained" color="primary" onClick={open}>
        {t('business.listing.profile.photo.upload')}
      </UploadButtonSC>
      <DeleteButtonSC variant="contained" color="secondary" onClick={onDelete}>
        {t('business.listing.profile.photo.delete')}
      </DeleteButtonSC>
    </ContainerSC>
  );
};

ProfileListingPhoto.propTypes = {
  value: PropTypes.string,
  onUpload: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default ProfileListingPhoto;
