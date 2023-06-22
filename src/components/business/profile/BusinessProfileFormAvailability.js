import PropTypes from 'prop-types';
import { Formik, FieldArray } from 'formik';
import Button from 'components/general/button';
import ListingFormSC from 'components/layout/listing/ListingFormSC';
import { NumberField, CheckboxField } from 'components/general/fields';
import Typography from 'components/general/typography/Typography';
import ListingSection from 'components/business/listing/ListingSection';
import ListingQuestion from 'components/business/listing/ListingQuestion';
import AvailabilityPeriod from 'components/business/profile/availability/AvailabilityPeriod';
import styled from 'styled-components';

const AvailabilityHeader = styled.div`
  display:flex;
  justify-content: space-between;
  align-items: center;
`;
const AvailabilityGeneric = styled.div`
  display: flex;
  gap: 50px;
  //display:grid;
  //grid-template-columns:1fr 1fr;
  //grid-gap:50px;
  //margin-bottom:50px;
`;
const AvailabilityActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${props => props.theme.space.small};
`;

const BusinessProfileFormAvailability = ({ data, onSubmit, t }) => {
  // TODO: show loading if haven't fetched data yet
  if (!data) return null;
  return (
    <Formik
      initialValues={data}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {
        ({ values, setFieldValue }) => (
          <ListingFormSC>
            <AvailabilityHeader>
              <Typography variant="h4" component="h1">
                Set your availability
              </Typography>
              <Button
                type="submit"
                color="primary"
                variant="contained"
              >
                Save
              </Button>
            </AvailabilityHeader>

            {/* TODO: requireApproval: Hide it for the time being.*/}
            {/* Discuss at a later point if we want to give the option of books without requiring approval*/}
            {/*<CheckboxField*/}
            {/*  name="requireApproval"*/}
            {/*  label={t('business.account.book.config.form.requireApproval')}*/}
            {/*/>*/}

            <ListingSection>
              <AvailabilityGeneric>
                <div>
                  <ListingQuestion
                    title={t('business.listing.profile.availability.minDays')}
                    description={t('business.listing.profile.availability.minDays.description')}
                  />
                  <NumberField
                    name="minDays"
                    variant="outlined"
                    placeholder={t('business.listing.profile.availability.minDays')}
                  />
                </div>
                <div>
                  <ListingQuestion
                    title={t('business.listing.profile.availability.maxDays')}
                    description={t('business.listing.profile.availability.maxDays.description')}
                  />
                  <NumberField
                    name="maxDays"
                    variant="outlined"
                    placeholder={t('business.listing.profile.availability.maxDays')}
                  />
                </div>
              </AvailabilityGeneric>
            </ListingSection>

            <ListingSection>
              <ListingQuestion
                title={t('business.listing.profile.availability.periods')}
                description={t('business.listing.profile.availability.periods.description')}
              />

              <FieldArray
                name="availabilityPeriods"
                render={
                  ({ remove, push }) => (
                    <>
                      {
                        values.availabilityPeriods?.map((period, i) => (
                          <AvailabilityPeriod
                            key={i}
                            name={`availabilityPeriods[${i}]`}
                            items={period.dates}
                            onRemove={() => remove(i)}
                            onDayChange={items => setFieldValue(`availabilityPeriods[${i}].dates`, items)}
                            disabledDays={
                              values.availabilityPeriods
                                .filter((_,index) => index !== i)
                                .flatMap(period => period.dates)
                            }
                          />
                        ))
                      }
                      <AvailabilityActions>
                        <Button
                          type="button"
                          color="primary"
                          variant="contained"
                          onClick={() => push({ amount: '', dates: [] })}
                        >
                          {t('business.account.book.config.form.add')}
                        </Button>
                        <Button
                          type="submit"
                          color="primary"
                          variant="contained"
                        >
                          Save
                        </Button>
                      </AvailabilityActions>
                    </>
                  )
                }
              />
            </ListingSection>

          </ListingFormSC>
        )
      }
    </Formik>
  );
}

BusinessProfileFormAvailability.propTypes = {
  data: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormAvailability;
