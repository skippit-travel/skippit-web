import PropTypes from 'prop-types';
import TextInput from 'components/general/inputs/TextInput';
import Typography from 'components/general/typography/Typography';
import EditSection from 'components/business/profile/edit/EditSection';
import UploadGallery from 'components/general/photo/UploadGallery';
import styled from 'styled-components';

const BioFieldSC = styled(TextInput)`
  width: 100%;
`;

const BusinessProfileEdit = ({ profile, editing, setEditing, onDropImage, onDeleteImage, t }) => (
  <div>
    <EditSection
      title={t('business.listing.profile.edit.photos')}
      editing={editing === 'photos'}
      onEdit={() => setEditing('photos')}
    >
      {
        editing === 'photos' && (
          <UploadGallery
            values={profile?.photos ?? []}
            onUpload={onDropImage}
            onDelete={onDeleteImage}
            t={t}
          />
        )
      }
    </EditSection>
    <EditSection
      title={t('business.listing.profile.edit.name')}
      editing={editing === 'name'}
      onEdit={() => setEditing('name')}
    >
      <Typography>{profile?.name}</Typography>
    </EditSection>
    <EditSection
      title={t('business.listing.profile.edit.bio')}
      editing={editing === 'bio'}
      onEdit={() => setEditing('bio')}
    >
      {
        editing !== 'bio' && (
          <Typography>{profile?.bio}</Typography>
        )
      }
      {
        editing === 'bio' && (
          <BioFieldSC
            name="bio"
            label={t('business.listing.profile.edit.bio')}
            value={profile?.bio}
            multiline
          />
        )
      }
    </EditSection>
    <EditSection
      title={t('business.listing.profile.edit.languages')}
      editing={editing === 'languages'}
      onEdit={() => setEditing('languages')}
    >
      {
        profile?.languages?.map(lang => lang.description).join(', ')
      }
    </EditSection>
    <EditSection
      title={t('business.listing.profile.edit.licenceTypes')}
      editing={editing === 'licenceTypes'}
      onEdit={() => setEditing('licenceTypes')}
    >
      {
        profile?.licenceTypes?.map(licenceType => t(licenceType)).join(', ')
      }
    </EditSection>
    <EditSection
      title={t('business.listing.profile.edit.workingAreas')}
      editing={editing === 'workingAreas'}
      onEdit={() => setEditing('workingAreas')}
    >
      {
        profile?.areaGroups?.map(areaGroup => t(areaGroup.code)).join(', ')
      }
    </EditSection>
    <EditSection
      title={t('business.listing.profile.edit.tags')}
      editing={editing === 'tags'}
      onEdit={() => setEditing('tags')}
    >
      {
        profile?.tags?.map(tag => tag.title).join(', ')
      }
    </EditSection>
  </div>
);

BusinessProfileEdit.propTypes = {
  profile: PropTypes.object.isRequired,
  editing: PropTypes.string,
  setEditing: PropTypes.func.isRequired,
  onDropImage: PropTypes.func.isRequired,
  onDeleteImage: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

BusinessProfileEdit.defaultProps = {
  editing: undefined,
};

export default BusinessProfileEdit;
