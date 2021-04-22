import PropTypes from 'prop-types';
import TextInput from 'components/general/inputs/TextInput';
import Typography from 'components/general/typography/Typography';
import EditSection from 'components/business/profile/edit/EditSection';
import styled from 'styled-components';

const UploadPhotoSC = styled.button`
  width: 80px;
  height: 80px;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  border: 2px dashed ${({ theme }) => theme.border.color.primary};
  border-radius: ${({ theme }) => theme.border.radius.primary};
  cursor: pointer;
`;
const BioFieldSC = styled(TextInput)`
  width: 100%;
`;

const BusinessProfileEdit = ({ profile, editing, setEditing, t }) => (
  <div>
    <EditSection
      title={t('business.listing.profile.edit.photos')}
      editing={editing === 'photos'}
      onEdit={() => setEditing('photos')}
    >
      {
        profile?.photos?.map(photo => (
          <img key={photo.id} alt="" src={photo.thumbnail} />
        ))
      }
      {
        editing === 'photos' && (
          <UploadPhotoSC>
            Upload Photo
          </UploadPhotoSC>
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
  t: PropTypes.func.isRequired,
};

BusinessProfileEdit.defaultProps = {
  editing: undefined,
};

export default BusinessProfileEdit;
