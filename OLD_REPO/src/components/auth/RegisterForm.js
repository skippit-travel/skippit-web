import PropTypes from 'prop-types';
import React, { useState } from 'react';
import withI18n from 'hoc/with-i18n';
import { ajaxService, Backend } from 'actions';
import { Formik, Field } from 'formik';
import { InputField } from 'components/fields';
import Button from 'components/general/button';
import { AuthForm, AuthFormTitle, AuthFormActions } from './auth-components';

const RegisterForm = ({ title, role, t }) => {
	const [response, setResponse] = useState(undefined);
	function onSubmit(values, { setSubmitting }) {
		values.role = role;
		ajaxService.post(Backend.REGISTER, values)
			.then(() => {
				setResponse('success');
				setSubmitting(false);
			})
			.catch(() => {
				setResponse('failure');
				setSubmitting(false);
			});
	};

	if ( response === 'success' ) {
		return <div className="register-form">
			<span className="success">A confirmation email has been sent to you!</span>
		</div>;
	}
	if ( response === 'failure' ) {
		return <div className="register-form">
			<span className="failure">An error occurred on registration.</span>
		</div>
	}
	return (
		<Formik
			initialValues={{email: '', firstName: '', lastName: '', password: '', passwordRepeat: '', acceptTerms: true}}
			validate={validate}
			onSubmit={onSubmit}>
			{
				({handleSubmit, handleChange, handleBlur, values, errors, touched}) => (
					<AuthForm onSubmit={handleSubmit}>
						<AuthFormTitle>{t(title)}</AuthFormTitle>
						<Field type="email" name="email" label={t("auth.register.email")} placeholder={t("auth.register.email")} component={InputField}/>
						<Field name="firstName" label={t("auth.register.firstName")} placeholder={t("auth.register.firstName")} component={InputField}/>
						<Field name="lastName" label={t("auth.register.lastName")} placeholder={t("auth.register.lastName")} component={InputField}/>
						<Field type="password" name="password" label={t("auth.register.password")} placeholder={t("auth.register.password")} component={InputField}/>
						<Field type="password" name="passwordRepeat" label={t("auth.register.passwordRepeat")} placeholder={t("auth.register.passwordRepeat")} component={InputField}/>
						<AuthFormActions>
							<Button type="submit">{t("auth.register.register")}</Button>
						</AuthFormActions>
					</AuthForm>
				)
			}
		</Formik>
	);
};

const validate = values => {
	let errors = {};
	if ( !values.email ) errors.email = 'Please type your email!';
	if ( !values.firstName ) errors.firstName = 'Please type your first name!';
	if ( !values.lastName ) errors.lastName = 'Please type your last name!';
	else if ( !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email) ) errors.email = 'Invalide email address!';
	if ( !values.password ) errors.password = 'Please choose a password!';
	if ( !values.passwordRepeat ) errors.passwordRepeat = 'Please enter your password again!';
	return errors;
};

RegisterForm.propTypes = {
	title: PropTypes.string.isRequired,
	role: PropTypes.string.isRequired
};

export default withI18n(RegisterForm);