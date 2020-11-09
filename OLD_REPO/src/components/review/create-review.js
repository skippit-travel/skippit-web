import PropTypes from 'prop-types';
import React from 'react';
import { ajaxService, Backend} from 'actions';
import { Formik, FastField } from 'formik';
import { InputField, SelectField } from 'components/fields'

const stars = [
	{id: 1, label:'1'},
	{id: 2, label:'2'},
	{id: 3, label:'3'},
	{id: 4, label:'4'},
	{id: 5, label:'5'}
];

const CreateReview = ({account}) => {

	function onSubmit(values, { setSubmitting }) {
		// TODO: refresh review list after creating a review
		ajaxService.post(Backend.REVIEWS, values);
	}

	return (
		<Formik
			initialValues={{account: {id:account}, rating: 1, descr: ''}}
			validate={validate}
			onSubmit={onSubmit}>
			{
				({handleSubmit, handleChange, handleBlur, values, errors, touched}) => (
					<form className="review-form" onSubmit={handleSubmit}>
						<div>
							<FastField name="descr" label="Write your review" placeholder="Write your review" component={InputField}/>
							{errors.email && touched.email && errors.email}
						</div>
						<div>
							<FastField
								name="rating"
								label="Rating"
								options={stars}
								labelProp="label"
								valueProp="id"
								component={SelectField} />
							{errors.passwordRepeat && touched.passwordRepeat && errors.passwordRepeat}
						</div>
						<button type="submit">Submit</button>
					</form>
				)
			}
		</Formik>
	);
};

const validate = values => {
	let errors = {};
	// if ( !values.email ) errors.email = 'Please type your email!';
	// else if ( !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email) ) errors.email = 'Invalide email address!';
	// if ( !values.password ) errors.password = 'Please choose a password!';
	// if ( !values.passwordRepeat ) errors.passwordRepeat = 'Please enter your password again!';
	return errors;
};

CreateReview.propType = {
	account: PropTypes.number.isRequired
};

export default CreateReview;