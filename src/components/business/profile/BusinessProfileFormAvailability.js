import PropTypes from 'prop-types';
import { Formik, Form, Field, FieldArray } from 'formik';
import Button from 'components/general/button';
import { NumberField, CheckboxField } from 'components/general/fields';
import Availability from 'components/business/profile/BusinessProfileAvailability';
import styled from 'styled-components';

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

const BusinessProfileFormAvailability = ({ availabilities, onSubmit, t }) => (
  <Formik
    initialValues={availabilities}
    onSubmit={onSubmit}
    enableReinitialize
  >
    {
      ({ setFieldValue, values }) => (
        <Form>
          <AvailabilityHeader>
            <h2>Setup your availability</h2>
            <Button type="submit">Save</Button>
          </AvailabilityHeader>
          <Field
            name="requireApproval"
            label={t('business.account.book.config.form.requireApproval')}
            component={CheckboxField}
          />
          <AvailabilityGeneric>
            <Field
              name="minDays"
              label={t('business.account.book.config.form.minDays')}
              component={NumberField}
            />
            <Field
              name="maxDays"
              label={t('business.account.book.config.form.maxDays')}
              component={NumberField}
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
                      />
                    ))
                  }
                  <AvailabilityActions>
                    <Button type="button" onClick={() => push({ eurocents: '', items: [] })}>Add</Button>
                  </AvailabilityActions>
                </>
              )
            }
          />
        </Form>
      )
    }
  </Formik>
);

BusinessProfileFormAvailability.propTypes = {
  availabilities: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default BusinessProfileFormAvailability;
