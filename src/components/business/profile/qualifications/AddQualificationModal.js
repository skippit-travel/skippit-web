import Image from 'next/image';
import { useState } from 'react';
import useI18n from 'i18n/useI18n';
import PropTypes from 'prop-types';
import { useDropzone } from 'react-dropzone';
import Button from 'components/general/button';
import Modal from 'components/layout/modal/Modal';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import { SelectInput, TextInput } from 'components/general/inputs';
import { ClassOutlinedIcon, FileUploadOutlinedIcon } from 'components/general/icons';
import styled from 'styled-components';

const ContainerSC = styled(DialogContent)`
  && {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: ${props => props.theme.space.small};
    padding-top: 6px !important;
    ${(props) => props.theme.media.tablet`
      width: 600px;
    `}
      ${(props) => props.theme.media.desktop`
    `}
  }
`;
const ButtonsSC = styled.div`
  display: flex;
  justify-content: flex-end;
`;
const SelectFieldSC = styled.div`
  display: flex;
  flex-shrink: 0;
  width: 100%;
`;
const TextInputSC = styled(TextInput)`
  && {
    display: flex;
    flex-shrink: 0;
    width: 100%;
  }
`;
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
const CancelSC = styled(Button)`
  && {
    margin-right: ${props => props.theme.space.small};
  }
`;
const SubmitSC = styled(Button)`
  &.Mui-disabled {
    color: #FFF;
    background-color: rgba(0, 0, 0, 0.12);
  }
`;

const AddQualificationModal = ({ isOpen, translationCode, options, onAddQualification, close }) => {
  const { t } = useI18n();
  const [qualification, setQualification] = useState('');
  const [other, setOther] = useState('');
  const [photo, setPhoto] = useState();
  const [blobUrl, setBlobUrl] = useState();
  const optionsLocal = [...options, { id: 'other', title: 'Other' }];

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    noClick: true,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/pjpeg': ['.pjpeg'],
      'image/png': ['.png']
    },
    onDrop: (acceptedFiles) => {
      setPhoto(acceptedFiles[0]);
      setBlobUrl(URL.createObjectURL(acceptedFiles[0]));
    },
  });

  return (
    <Modal visible={isOpen} handleClose={close}>
      <DialogTitle>{t(`listing.crew.licence.${translationCode}.modal.title`)}</DialogTitle>
      <ContainerSC>
        <SelectFieldSC>
          <SelectInput
            name="qualification"
            label={t(`listing.crew.licence.${translationCode}.modal.select`)}
            options={optionsLocal}
            labelProp="title"
            valueProp="id"
            value={qualification}
            onChange={sel => setQualification(sel.target.value)}
          />
        </SelectFieldSC>
        {
          qualification === 'other' && (
            <TextInputSC
              name="other"
              placeholder={t(`listing.crew.licence.${translationCode}.other`)}
              label={t(`listing.crew.licence.${translationCode}.other`)}
              variant="outlined"
              value={other}
              onChange={e => setOther(e.target.value)}
            />
          )
        }
        <UploadContainerSC {...getRootProps()} $isDragActive={isDragActive}>
          <input {...getInputProps()} />
          { blobUrl && <UploadImageSC src={blobUrl} alt="qualification" width={50} height={50} /> }
          { !blobUrl && <ClassOutlinedIcon fontSize="large" /> }
          <UploadDescriptionSC>
            <UploadDescriptionTitleSC>{t(`listing.crew.licence.${translationCode}.modal.upload.description`)}</UploadDescriptionTitleSC>
            <UploadDescriptionExtensionsSC>{t(`listing.crew.licence.${translationCode}.modal.upload.extensions`)}</UploadDescriptionExtensionsSC>
          </UploadDescriptionSC>
          <UploadButtonSC onClick={open}>
            <FileUploadOutlinedIcon fontSize="small" />
            Upload
          </UploadButtonSC>
        </UploadContainerSC>
        <ButtonsSC>
          <CancelSC
            type="button"
            color="secondary"
            onClick={close}
          >
            Cancel
          </CancelSC>
          <SubmitSC
            type="button"
            color="primary"
            variant="contained"
            disabled={!qualification || !photo}
            onClick={() => {
              onAddQualification({
                file: photo,
                qualification: qualification !== 'other' ? qualification : undefined,
                other: qualification === 'other' ? other : undefined,
              });
              close();
            }}
          >
            OK
          </SubmitSC>
        </ButtonsSC>
      </ContainerSC>
    </Modal>
  );
};

AddQualificationModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  translationCode: PropTypes.string.isRequired,
  options: PropTypes.array.isRequired,
  onAddQualification: PropTypes.func.isRequired,
  close: PropTypes.func.isRequired,
};

export default AddQualificationModal;
