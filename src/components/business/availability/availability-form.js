import 'scss/business/availability-form.scss';
import React, { PureComponent } from 'react';
import { Formik, Form, FieldArray } from 'formik';
import Availability from 'components/business/availability/availability';

const initialValuesDefaults = {
	availabilities: [
		{ price:'', items:[] }
	]
};

class AvailabilityForm extends PureComponent {

	renderAvailabilities = (values, setFieldValue) => ({remove, push}) => <>
		{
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
			<button type="button" onClick={() => push({price:'', items:[]})}>Add</button>
		</div>
	</>;

	render() {
		const { initialValues, onSubmit } = this.props;
		return (
			<>
				<Formik
					initialValues={initialValues || initialValuesDefaults}
					validate={validate}
					onSubmit={onSubmit}
					render={
						({ handleSubmit, handleChange, handleBlur, setFieldValue, values, errors, touched }) => (
							<Form className="availabilities">
								<div className="availabilities__header">
									<h2>Setup your availability</h2>
									<button type="submit">Save</button>
								</div>
								<FieldArray
									name="availabilities"
									render={this.renderAvailabilities(values, setFieldValue)}/>
							</Form>
						)
					}/>
			</>
		);
	}
}

function validate(values) {
	let errors = {};
	return errors;
}

export default AvailabilityForm;