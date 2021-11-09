import PropTypes from 'prop-types';
import { Formik, FieldArray } from 'formik';
import Button from 'components/general/button';
import ListingFormSC from 'components/layout/listing/ListingFormSC';
import { NumberField, CheckboxField } from 'components/general/fields';
import Availability from 'components/business/profile/BusinessProfileAvailability';
import styled from 'styled-components';
import Typography from 'components/general/typography/Typography';

const AvailabilityHeader = styled.div`
  display:flex;
  justify-content: space-between;
  align-items: center;
`;
const AvailabilityGeneric = styled.div`
  display:grid;
  grid-template-columns:1fr 1fr;
  grid-gap:50px;
  margin-bottom:50px;
`;
const AvailabilityActions = styled.div`
  text-align: right;
`;

const BusinessProfileFormAvailability = ({ data, onSubmit, t }) => (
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
          <CheckboxField
            name="requireApproval"
            label={t('business.account.book.config.form.requireApproval')}
          />
          <AvailabilityGeneric>
            <NumberField
              name="minDays"
              label={t('business.account.book.config.form.minDays')}
              variant="outlined"
            />
            <NumberField
              name="maxDays"
              label={t('business.account.book.config.form.maxDays')}
              variant="outlined"
            />
          </AvailabilityGeneric>
          <FieldArray
            name="availabilities"
            render={
              ({ remove, push }) => (
                <>
                  {
                    values.availabilities?.map((availability, i) => (
                      <Availability
                        key={i}
                        name={`availabilities[${i}]`}
                        items={availability.items}
                        remove={() => remove(i)}
                        setItems={items => setFieldValue(`availabilities[${i}].items`, items)}
                        disabledDays={
                          values.availabilities
                            .filter((_,index) => index !== i)
                            .flatMap(av => av.items)
                            .map(item => item.date)
                        }
                      />
                    ))
                  }
                  <AvailabilityActions>
                    <Button
                      type="button"
                      color="primary"
                      variant="contained"
                      onClick={() => push({ eurocents: '', items: [] })}
                    >
                      {t('business.account.book.config.form.add')}
                    </Button>
                  </AvailabilityActions>
                </>
              )
            }
          />
        </ListingFormSC>
      )
    }
  </Formik>
);

BusinessProfileFormAvailability.propTypes = {
  data: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormAvailability;
