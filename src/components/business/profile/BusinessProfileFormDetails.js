import PropTypes from 'prop-types';
import { SelectField } from 'components/general/fields';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';

const BusinessProfileFormDetails = ({ tags, languages, areaGroupsOptions, t }) => (
  <>
    <ListingSection>
      <ListingQuestion
        title={t('business.listing.profile.details.language.title')}
        description={t('business.listing.profile.details.language.description')}
      />
      <SelectField
        name="languages"
        placeholder={t('business.listing.profile.details.language.select')}
        options={languages}
        labelProp="description"
        valueProp="id"
        multiple
      />
    </ListingSection>
    <ListingSection>
      <ListingQuestion
        title={t('business.listing.profile.details.working-area.title')}
        description={t('business.listing.profile.details.working-area.description')}
      />
      <SelectField
        name="areaGroups"
        placeholder={t('business.listing.profile.details.working-area.select')}
        options={areaGroupsOptions}
        multiple
      />
    </ListingSection>
    <ListingSection>
      <ListingQuestion
        title={t('business.listing.profile.details.tags.title')}
        description={t('business.listing.profile.details.tags.description')}
      />
      <SelectField
        name="tags"
        placeholder={t('business.listing.profile.details.tags.select')}
        options={tags}
        labelProp="title"
        valueProp="id"
        multiple
      />
    </ListingSection>
  </>
);

BusinessProfileFormDetails.propTypes = {
  tags: PropTypes.array.isRequired,
  languages: PropTypes.array.isRequired,
  areaGroupsOptions: PropTypes.array.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormDetails;
