import styled from 'styled-components';
import React, { useState, useEffect } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import { CommonsUtils } from 'utils';
import { withI18n, withAuth }  from 'hoc';
import { ajaxService, Backend } from 'actions';
import { Formik, Form, Field, FieldArray } from 'formik';
import { Button } from 'components/general/button';
import { NumberField, CheckboxField } from 'components/fields';
import Availability from './Availability';

const AvailabilitiesHeader = styled.div`
	display:flex;
	justify-content: space-between;
	align-items: center;
`;
const AvailabilitiesGeneric = styled.div`
    display:grid;
    grid-template-columns:1fr 1fr;
    grid-gap:50px;
    margin-bottom:50px;
`;
const AvailabilitiesActions = styled.div`
    text-align: right;
`;

const InitialValuesDefaults = {
	minDays:'',
	maxDays:'',
	availabilities: [
		{ eurocents:'', items:[] }
	]
};

const AvailabilityForm = ({t}) => {
	const [ availabilities, setAvailabilities ] = useState(InitialValuesDefaults);
	useEffect(() => {
		fetchData();
	}, []);


	async function fetchData() {
		const res = await ajaxService.get(Backend.AVAILABILITIES);
		setAvailabilities(a => ({
			...cloneDeep(a),
			...res
		}));
	}

	async function onSubmit(values) {
		await ajaxService.post(Backend.AVAILABILITIES, values);
		fetchData();
	}

	const renderAvailabilities = (values, setFieldValue) => ({remove, push}) => (
        <>
            {
                values.availabilities &&
                values.availabilities.map((availability, i) => (
                    <Availability
                        key={i}
                        name={`availabilities[${i}]`}
                        items={availability.items}
                        remove={() => remove(i)}
                        setItems={items => setFieldValue(`availabilities[${i}].items`, items)}/>
                ))
            }
            <AvailabilitiesActions>
                <Button type="button" onClick={() => push({eurocents: '', items: []})}>Add</Button>
            </AvailabilitiesActions>
        </>
    );

	return (
		<Formik
			initialValues={availabilities}
			validate={validate}
			onSubmit={onSubmit}
			enableReinitialize={true}
			render={
				({ handleSubmit, handleChange, handleBlur, setFieldValue, values, errors, touched }) => (
					<Form>
						<AvailabilitiesHeader>
							<h2>Setup your availability</h2>
							<Button type="submit">Save</Button>
						</AvailabilitiesHeader>
						<Field
							name="requireApproval"
							label={t("business.account.book.config.form.requireApproval")}
							component={CheckboxField}
						/>
						<AvailabilitiesGeneric>
							<Field
								name="minDays"
								label={t("business.account.book.config.form.minDays")}
								component={NumberField}/>
							<Field
								name="maxDays"
								label={t("business.account.book.config.form.maxDays")}
								component={NumberField}/>
						</AvailabilitiesGeneric>
						<FieldArray
							name="availabilities"
							render={renderAvailabilities(values, setFieldValue)}/>
					</Form>
				)
			}/>
	);
};

function validate(values) {
	let errors = {};
	return errors;
}

export default withI18n(withAuth([CommonsUtils.Roles.BUSINESS])(AvailabilityForm));