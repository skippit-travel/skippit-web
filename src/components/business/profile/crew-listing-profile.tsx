import useI18n from 'i18n/use-i18n';
import { useFormikContext, getIn } from 'formik';
import { UploadType } from 'utils/vars/commons/file-vars';
import { getUserPlaceholderImage } from 'utils/media-utils';
import UploadGallery from 'components/general/photo/upload-gallery';
import UploadPhoto from 'components/settings/personal/upload-photo';
import ListingSection from 'components/business/listing/listing-section';
import ListingQuestion from 'components/business/listing/listing-question';
import TextField from 'components/general/fields/text-field';
import SelectField from 'components/general/fields/select-field';
import useUpload from 'hooks/file/use-upload';
import type { CrewFormValues } from 'utils/helpers/listing/crew-helpers';
import styles from 'components/business/profile/crew-listing-profile.module.scss';

type Option = { value: number; label: string };
type Upload = ReturnType<typeof useUpload>;

type Props = {
  skipperId: number;
  regionsOptions: Option[];
  areaGroupsOptions: Option[];
  onUploadUserPhoto: (acceptedFiles: File[]) => void;
  onDeleteUserPhoto: () => void;
  onUpload: Upload['onUpload'];
  onDelete: Upload['onDelete'];
};

const CrewListingProfile = ({
  skipperId,
  regionsOptions,
  areaGroupsOptions,
  onUploadUserPhoto,
  onDeleteUserPhoto,
  onUpload,
  onDelete,
}: Props) => {
  const { t } = useI18n();
  const { values, errors, touched, setValues } = useFormikContext<CrewFormValues>();
  const galleryPhotos = values.galleryPhotos ?? [];

  const onDropImage = (acceptedFiles: File[]) => {
    if (!skipperId) return;
    onUpload({
      owner: skipperId,
      uploadType: UploadType.GALLERY,
      files: acceptedFiles,
    }).forEach(p => p.then(res => setValues(state => ({ ...state, galleryPhotos: [...(state.galleryPhotos ?? []), res.data] }))));
  };

  const onDeleteImage = (id: number) => {
    onDelete(id).then(() => setValues(state => ({ ...state, galleryPhotos: state.galleryPhotos?.filter(image => image.id !== id) })));
  };
  return (
    <>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.profile.image.title')} description={t('listing.crew.profile.image.description')} />
        <UploadPhoto
          value={values.userPhoto?.small}
          placeholder={getUserPlaceholderImage().small}
          onUpload={onUploadUserPhoto}
          onDelete={onDeleteUserPhoto}
        />
        {getIn(errors, 'userPhoto') && getIn(touched, 'userPhoto') && <span className={styles.error}>{t(getIn(errors, 'userPhoto'))}</span>}
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.profile.bio.title')} description={t('listing.crew.profile.bio.description')} />
        <TextField
          name="bio"
          placeholder={t('business.listing.profile.basics.bio.placeholder')}
          variant="outlined"
          multiline
          minRows={3}
          slotProps={{ htmlInput: { maxLength: 1500 } }}
          className={styles.bio}
        />
      </ListingSection>
      <ListingSection>
        <ListingQuestion title={t('listing.crew.profile.gallery.title')} description={t('listing.crew.profile.gallery.description')} />
        <UploadGallery values={galleryPhotos} onUpload={onDropImage} onDelete={onDeleteImage} />
        {getIn(errors, 'galleryPhotos') && getIn(touched, 'galleryPhotos') && (
          <span className={styles.error}>{t(getIn(errors, 'galleryPhotos'))}</span>
        )}
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.profile.working-area.title')}
          description={t('listing.crew.profile.working-area.description')}
        />
        <SelectField
          name="regions"
          placeholder={t('listing.crew.profile.working-area.select')}
          options={regionsOptions}
          allOption
          displayEmpty
        />
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('listing.crew.profile.working-area.title')}
          description={t('listing.crew.profile.working-area.description')}
        />
        <SelectField
          name="areaGroups"
          placeholder={t('listing.crew.profile.working-area.select')}
          options={areaGroupsOptions}
          allOption
          displayEmpty
        />
      </ListingSection>
    </>
  );
};


export default CrewListingProfile;
