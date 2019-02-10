import React, { PureComponent } from 'react';
import withI18n from 'hoc/with-i18n';
import { connect } from 'react-redux';
import { login } from 'actions/auth';
import { Formik, Field } from 'formik';
import Button from 'components/general/button';
import InputField from 'components/fields/input';

import 'scss/auth/auth.scss';

class LoginForm extends PureComponent {

	onSubmit = (values, { setSubmitting }) => this.props.login(values.username, values.password, path => this.props.history.push(path));
	render() {
		const { t } = this.props;
		return (
			<Formik
				initialValues={{ username: '', password: '' }}
				validate={validate}
				onSubmit={this.onSubmit}>
				{
					({ handleSubmit, handleChange, handleBlur, values, errors, touched }) => (
						<form className="auth" onSubmit={handleSubmit}>
							<h2>{t("auth.login.title")}</h2>
							<Field
								type="email"
								name="username"
								label={t("auth.login.email")}
								placeholder={t("auth.login.email")}
								component={InputField}/>
							<Field
								type="password"
								name="password"
								label={t("auth.login.password")}
								placeholder={t("auth.login.password")}
								component={InputField}/>
							<div className="auth__actions">
								<Button type="submit">{t("auth.login.login")}</Button>
							</div>
						</form>
					)
				}
			</Formik>
		);
	}
}

function validate(values) {
	let errors = {};
	if ( !values.username ) errors.username = 'Please type your email!';
	if ( !values.password ) errors.password = 'Please choose a password!';
	return errors;
}

export default connect(null, {login})(withI18n(LoginForm));