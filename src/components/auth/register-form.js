import React, { PureComponent } from 'react';
import withI18n from 'hoc/with-i18n';
import { connect } from 'react-redux';
import { register } from 'actions/auth';
import { Formik, Field } from 'formik';
import { InputField } from 'components/fields';
import Button from 'components/general/button';

import 'scss/auth/auth.scss';

class RegisterForm extends PureComponent {

	state = {};

	onSubmit = (values, { setSubmitting }) => {
		values.role = this.props.role;
		this.props.register(values,
			() => {
				this.setState({response: 'success'});
				setSubmitting(false);
			},
			() => {
				this.setState({response: 'failure'});
				setSubmitting(false);
			});
	};

	render() {
		const { t, title } = this.props;
		if ( this.state.response === 'success' ) {
			return <div className="register-form">
				<span className="success">A confirmation email has been sent to you!</span>
			</div>;
		}
		if ( this.state.response === 'failure' ) {
			return <div className="register-form">
				<span className="failure">An error occured on registration.</span>
			</div>
		}
		return (
			<Formik
				initialValues={{email: '', firstName: '', lastName: '', password: '', passwordRepeat: '', acceptTerms: true}}
				validate={validate}
				onSubmit={this.onSubmit.bind(this)}>
				{
					({handleSubmit, handleChange, handleBlur, values, errors, touched}) => (
						<form className="auth" onSubmit={handleSubmit}>
							<h2>{t(title)}</h2>
							<Field type="email" name="email" label={t("auth.register.email")} placeholder={t("auth.register.email")} component={InputField}/>
							<Field name="firstName" label={t("auth.register.firstName")} placeholder={t("auth.register.firstName")} component={InputField}/>
							<Field name="lastName" label={t("auth.register.lastName")} placeholder={t("auth.register.lastName")} component={InputField}/>
							<Field type="password" name="password" label={t("auth.register.password")} placeholder={t("auth.register.password")} component={InputField}/>
							<Field type="password" name="passwordRepeat" label={t("auth.register.passwordRepeat")} placeholder={t("auth.register.passwordRepeat")} component={InputField}/>
							<div className="auth__actions">
								<Button type="submit">{t("auth.register.register")}</Button>
							</div>
						</form>
					)
				}
			</Formik>
		);
	}
}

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

export default connect(null, { register })(withI18n(RegisterForm));