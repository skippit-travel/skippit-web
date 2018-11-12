import React from 'react';
import axios from 'axios';
import { Formik, FastField } from 'formik';

const onSubmit = (values, { setSubmitting }) => {
	axios.post("/oauth/register/", values)
		.then(res => setSubmitting(false))
		.catch(err => setSubmitting(false));
};

const validate = values => {
	let errors = {};
	if ( !values.email ) errors.email = 'Please type your email!';
	else if ( !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email) ) errors.email = 'Invalide email address!';
	if ( !values.password ) errors.password = 'Please choose a password!';
	if ( !values.passwordRepeat ) errors.passwordRepeat = 'Please enter your password again!';
	return errors;
};

const RegisterForm = props =>
	<Formik
		initialValues={{ email: '', password: '', passwordRepeat: '', acceptTerms: true }}
		validate={validate}
		onSubmit={onSubmit}>
		{
			({ handleSubmit, handleChange, handleBlur, values, errors, touched }) => (
				<form onSubmit={handleSubmit}>
					<div>
						<FastField type="email" name="email" placeholder="Email" />
						{errors.email && touched.email && errors.email}
					</div>
					<div>
						<FastField type="password" name="password" placeholder="Password" />
						{errors.password && touched.password && errors.password}
					</div>
					<div>
						<FastField type="password" name="passwordRepeat" placeholder="Repeat password" />
						{errors.passwordRepeat && touched.passwordRepeat && errors.passwordRepeat}
					</div>
					<button type="submit">Register</button>
				</form>
			)
		}
	</Formik>

export default RegisterForm;