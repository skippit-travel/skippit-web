import PropTypes from 'prop-types';
import { useState } from 'react';
import Image from 'next/image';
import useI18n from 'i18n/useI18n';
import { useDropzone } from 'react-dropzone';
import { BadgeOutlinedIcon, FileUploadOutlinedIcon } from 'components/general/icons';
import styled from 'styled-components';

const UploadContainerSC = styled.div`
    display: flex;
    align-items: center;
    gap: ${props => props.theme.space.small};
    padding: ${props => props.theme.space.xxsmall};
    border: 1px solid rgba(0, 0, 0, 0.23);
    border-radius: 4px;
    ${props => props.$isDragActive && `
    border-width: 2px;
    border-color: #1976d2;
  `}
`;
const UploadImageSC = styled(Image)`
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 4px;
  box-shadow: 0 0 1px 0 rgba(0,0,0,0.5);
`;
const UploadDescriptionSC = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  gap: ${props => props.theme.space.xxxsmall};
`;
const UploadDescriptionTitleSC = styled.span`
  font-weight: 600;
  font-size: ${props => props.theme.font.size.medium};
`;
const UploadDescriptionExtensionsSC = styled.span`
  color: ${props => props.theme.palette.primary.light};
  font-size: ${props => props.theme.font.size.small};
`;
const UploadButtonSC = styled.button`
  margin-left: auto;
  padding: ${props => props.theme.space.xxsmall};
  font-size: 0;
  border: 1px solid rgba(0, 0, 0, 0.23);
  border-radius: 50%;
  cursor: pointer;
  &:hover {
    border-color: rgba(0, 0, 0, 0.87);
  }
`;

const CrewListingIdentityCardImageField = ({ title, updateFile }) => {
  const { t } = useI18n();
  const [blobUrl, setBlobUrl] = useState();
  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    noClick: true,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/pjpeg': ['.pjpeg'],
      'image/png': ['.png']
    },
    onDrop: (acceptedFiles) => {
      updateFile(acceptedFiles[0]);
      setBlobUrl(URL.createObjectURL(acceptedFiles[0]));
    },
  });

  return (
    <UploadContainerSC {...getRootProps()} $isDragActive={isDragActive}>
      <input {...getInputProps()} />
      { blobUrl && <UploadImageSC src={blobUrl} alt="qualification" width={50} height={50} /> }
      { !blobUrl && <BadgeOutlinedIcon fontSize="large" /> }
      <UploadDescriptionSC>
        <UploadDescriptionTitleSC>{title}</UploadDescriptionTitleSC>
        <UploadDescriptionExtensionsSC>{t('listing.crew.identity.card.extensions')}</UploadDescriptionExtensionsSC>
      </UploadDescriptionSC>
      <UploadButtonSC onClick={open}>
        <FileUploadOutlinedIcon fontSize="small" />
        Upload
      </UploadButtonSC>
    </UploadContainerSC>
  );
};

CrewListingIdentityCardImageField.propTypes = {
  title: PropTypes.string.isRequired,
  updateFile: PropTypes.func.isRequired,
};

export default CrewListingIdentityCardImageField;
