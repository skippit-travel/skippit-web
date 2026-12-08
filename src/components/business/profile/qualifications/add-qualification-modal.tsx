import Image from 'next/image';
import { useState } from 'react';
import useI18n from 'i18n/use-i18n';
import { useDropzone } from 'react-dropzone';
import Button from '@mui/material/Button';
import Modal from 'components/layout/modal/modal';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import SelectInput from 'components/general/inputs/select-input';
import TextInput from 'components/general/inputs/text-input';
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import type QualificationDef from 'utils/shapes/commons/qualification-def';
import styles from 'components/business/profile/qualifications/add-qualification-modal.module.scss';

export type NewQualification = { file: File; qualification?: number; other?: string };

type Props = {
  isOpen: boolean;
  translationCode: string;
  options: QualificationDef[];
  onAddQualification: (values: NewQualification) => Promise<void>;
  close: () => void;
};

const AddQualificationModal = ({ isOpen, translationCode, options, onAddQualification, close }: Props) => {
  const { t } = useI18n();
  const [qualification, setQualification] = useState<number | 'other' | ''>('');
  const [other, setOther] = useState('');
  const [photo, setPhoto] = useState<File>();
  const [blobUrl, setBlobUrl] = useState<string>();
  const optionsLocal = [...options.map(option => ({ value: option.id, label: option.title })), { value: 'other', label: 'Other' }];

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    noClick: true,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/pjpeg': ['.pjpeg'],
      'image/png': ['.png'],
    },
    onDrop: acceptedFiles => {
      setPhoto(acceptedFiles[0]);
      setBlobUrl(URL.createObjectURL(acceptedFiles[0]));
    },
  });

  return (
    <Modal open={isOpen} onClose={close}>
      <DialogTitle>{t(`listing.crew.licence.${translationCode}.modal.title`)}</DialogTitle>
      <DialogContent className={styles.container}>
        <div className={styles.selectField}>
          <SelectInput
            name="qualification"
            label={t(`listing.crew.licence.${translationCode}.modal.select`)}
            options={optionsLocal}
            value={qualification}
            onChange={event => {
              const { value } = event.target;
              if (typeof value === 'number' || value === 'other') setQualification(value);
            }}
          />
        </div>
        {qualification === 'other' && (
          <TextInput
            name="other"
            placeholder={t(`listing.crew.licence.${translationCode}.other`)}
            label={t(`listing.crew.licence.${translationCode}.other`)}
            variant="outlined"
            value={other}
            onChange={e => setOther(e.target.value)}
            className={styles.textInput}
          />
        )}
        <div {...getRootProps()} className={`${styles.uploadContainer} ${isDragActive ? styles.isDragActive : ''}`}>
          <input {...getInputProps()} />
          {blobUrl && <Image src={blobUrl} alt="qualification" width={50} height={50} className={styles.uploadImage} />}
          {!blobUrl && <ClassOutlinedIcon fontSize="large" />}
          <div className={styles.uploadDescription}>
            <span className={styles.uploadDescriptionTitle}>{t(`listing.crew.licence.${translationCode}.modal.upload.description`)}</span>
            <span className={styles.uploadDescriptionExtensions}>
              {t(`listing.crew.licence.${translationCode}.modal.upload.extensions`)}
            </span>
          </div>
          <button onClick={open} className={styles.uploadButton}>
            <FileUploadOutlinedIcon fontSize="small" />
            Upload
          </button>
        </div>
        <div className={styles.buttons}>
          <Button type="button" color="secondary" onClick={close} className={styles.cancel}>
            Cancel
          </Button>
          <Button
            type="button"
            color="primary"
            variant="contained"
            disabled={!qualification || !photo}
            onClick={() => {
              if (!photo) return;
              onAddQualification({
                file: photo,
                qualification: typeof qualification === 'number' ? qualification : undefined,
                other: qualification === 'other' ? other : undefined,
              });
              close();
            }}
            className={styles.submit}
          >
            OK
          </Button>
        </div>
      </DialogContent>
    </Modal>
  );
};

export default AddQualificationModal;
