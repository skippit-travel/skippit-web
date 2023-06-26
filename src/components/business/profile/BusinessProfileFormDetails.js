import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import { SelectField, SelectWithAllOptionField } from 'components/general/fields';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';

const BusinessProfileFormDetails = ({ tagsOptions, languagesOptions, areaGroupsOptions, onChange }) => {
  const { t } = useI18n();
  return (
    <>
      <ListingSection>
        <ListingQuestion
          title={t('business.listing.profile.details.language.title')}
          description={t('business.listing.profile.details.language.description')}
        />
        <SelectField
          name="languages"
          placeholder={t('business.listing.profile.details.language.select')}
          options={languagesOptions}
          multiple
        />
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('business.listing.profile.details.working-area.title')}
          description={t('business.listing.profile.details.working-area.description')}
        />
        <SelectWithAllOptionField
          name="areaGroups"
          placeholder={t('business.listing.profile.details.working-area.select')}
          options={areaGroupsOptions}
          onChange={onChange}
        />
      </ListingSection>
      <ListingSection>
        <ListingQuestion
          title={t('business.listing.profile.details.tags.title')}
          description={t('business.listing.profile.details.tags.description')}
        />
        <SelectWithAllOptionField
          name="tags"
          placeholder={t('business.listing.profile.details.tags.select')}
          options={tagsOptions}
          onChange={onChange}
        />
      </ListingSection>
    </>
  );
}

BusinessProfileFormDetails.propTypes = {
  tagsOptions: PropTypes.array.isRequired,
  languagesOptions: PropTypes.array.isRequired,
  areaGroupsOptions: PropTypes.array.isRequired,
};

export default BusinessProfileFormDetails;
