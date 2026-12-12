import useI18n from 'i18n/use-i18n';
import { useFormikContext, getIn } from 'formik';
import { UploadType } from 'utils/vars/commons/file-vars';
import { getUserPlaceholderImage } from 'utils/media-utils';
import UploadGallery from 'components/general/photo/upload-gallery';
import UploadPhoto from 'components/settings/personal/upload-photo';
import ListingSection from 'components/business/listing/listing-section';
import TextField from 'components/general/fields/text-field';
import PlacesField from 'components/general/fields/places-field';
import useUpload from 'hooks/file/use-upload';
import type { CrewFormValues } from 'utils/helpers/listing/crew-helpers';

type Upload = ReturnType<typeof useUpload>;

type Props = {
  skipperId: number;
  onUploadUserPhoto: (acceptedFiles: File[]) => void;
  onDeleteUserPhoto: () => void;
  onUpload: Upload['onUpload'];
  onDelete: Upload['onDelete'];
};

const CrewListingProfile = ({
  skipperId,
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
      onUploaded: image => setValues(state => ({ ...state, galleryPhotos: [...(state.galleryPhotos ?? []), image] })),
    });
  };

  const onDeleteImage = (id: number) => {
    onDelete(id, () => setValues(state => ({ ...state, galleryPhotos: state.galleryPhotos?.filter(image => image.id !== id) })));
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
      <ListingSection title={t('listing.crew.profile.departure-areas.title')} description={t('listing.crew.profile.departure-areas.description')}>
        <PlacesField name="departureAreas" addLabel={t('listing.crew.profile.departure-areas.add')} />
      </ListingSection>
      <ListingSection title={t('listing.crew.profile.cruising-areas.title')} description={t('listing.crew.profile.cruising-areas.description')}>
        <PlacesField name="cruisingAreas" addLabel={t('listing.crew.profile.cruising-areas.add')} />
      </ListingSection>
    </>
  );
};

export default CrewListingProfile;
