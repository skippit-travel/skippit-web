import useI18n from 'i18n/use-i18n';
import { useFormikContext, getIn } from 'formik';
import { UploadType } from 'utils/vars/commons/file-vars';
import { getUserPlaceholderImage } from 'utils/media-utils';
import UploadGallery from 'components/general/photo/upload-gallery';
import UploadPhoto from 'components/settings/personal/upload-photo';
import ListingSection from 'components/business/listing/listing-section';
import TextField from 'components/general/fields/text-field';
import SelectField from 'components/general/fields/select-field';
import useUpload from 'hooks/file/use-upload';
import type { CrewFormValues } from 'utils/helpers/listing/crew-helpers';
import type { SelectOption } from 'components/general/inputs/select-input';

type Upload = ReturnType<typeof useUpload>;

type Props = {
  skipperId: number;
  regionsOptions: SelectOption[];
  areaGroupsOptions: SelectOption[];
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
  const errorOf = (name: string) => (getIn(errors, name) && getIn(touched, name) ? t(getIn(errors, name)) : undefined);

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

  const error = (name: string) => {
    const message = errorOf(name);
    return message && <p role="alert" className="m-0 text-sm text-danger">{message}</p>;
  };

  return (
    <>
      <ListingSection title={t('listing.crew.profile.image.title')} description={t('listing.crew.profile.image.description')}>
        <UploadPhoto
          value={values.userPhoto?.small}
          placeholder={getUserPlaceholderImage().small}
          onUpload={onUploadUserPhoto}
          onDelete={onDeleteUserPhoto}
        />
        {error('userPhoto')}
      </ListingSection>
      <ListingSection title={t('listing.crew.profile.bio.title')} description={t('listing.crew.profile.bio.description')}>
        <TextField
          name="bio"
          placeholder={t('business.listing.profile.basics.bio.placeholder')}
          multiline
          minRows={6}
          maxLength={1500}
        />
      </ListingSection>
      <ListingSection title={t('listing.crew.profile.gallery.title')} description={t('listing.crew.profile.gallery.description')}>
        <UploadGallery values={galleryPhotos} onUpload={onDropImage} onDelete={onDeleteImage} />
        {error('galleryPhotos')}
      </ListingSection>
      <ListingSection title={t('listing.crew.profile.regions.title')} description={t('listing.crew.profile.regions.description')}>
        <SelectField name="regions" placeholder={t('listing.crew.profile.regions.select')} options={regionsOptions} allOption />
      </ListingSection>
      <ListingSection title={t('listing.crew.profile.working-area.title')} description={t('listing.crew.profile.working-area.description')}>
        <SelectField name="areaGroups" placeholder={t('listing.crew.profile.working-area.select')} options={areaGroupsOptions} allOption />
      </ListingSection>
    </>
  );
};

export default CrewListingProfile;
