import React, { useState, useEffect } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import withI18n from 'hoc/with-i18n';
import { ajaxService, Backend } from 'actions';
import { Formik, Form, Field, FieldArray } from 'formik';
import { NumberField } from 'components/fields';
import Availability from './Availability';

import "scss/business/availability-form.scss";

const InitialValuesDefaults = {
	minDays:'',
	maxDays:'',
	availabilities: [
		{ price:'', items:[] }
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
            <div className="availabilities__actions">
                <button type="button" onClick={() => push({price: '', items: []})}>Add</button>
            </div>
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
					<Form className="availabilities">
						<div className="availabilities__header">
							<h2>Setup your availability</h2>
							<button type="submit">Save</button>
						</div>
						<div className="availabilities__generic">
							<Field
								name="minDays"
								label={t("availabilities.form.minDays")}
								component={NumberField}/>
							<Field
								name="maxDays"
								label={t("availabilities.form.maxDays")}
								component={NumberField}/>
						</div>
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

export default withI18n(AvailabilityForm);