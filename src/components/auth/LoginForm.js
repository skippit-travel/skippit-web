import PropTypes from 'prop-types';
import React from 'react';
import withI18n from 'hoc/with-i18n';
import { useMe } from 'context/me-context';
import { loginConfig, loginActions } from 'actions/auth';
import { ajaxService, Backend } from 'actions';
import { Formik, Field } from 'formik';
import Button from 'components/general/button';
import InputField from 'components/fields/input';
import { AuthForm, AuthFormTitle, AuthFormActions } from './auth-components';

const LoginForm = ({history, t}) => {
	const dispatch = useMe()[1];
	async function onSubmit(values, { setSubmitting }) {
		const { data, config } = loginConfig(values.username, values.password);
		const res = await ajaxService.post(Backend.LOGIN, data, config);
		if ( res ) {
			const path = loginActions(res);
			dispatch({type:'load'});
			history.push({
				pathname: (history.location.state && history.location.state.from) ? history.location.state.from : path,
				search: history.location.search
			})
		}
	}

	return (
		<Formik
			initialValues={{ username: '', password: '' }}
			validate={validate}
			onSubmit={onSubmit}>
			{
				({ handleSubmit, handleChange, handleBlur, values, errors, touched }) => (
					<AuthForm onSubmit={handleSubmit}>
						<AuthFormTitle>{t("auth.login.title")}</AuthFormTitle>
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
						<AuthFormActions>
							<Button type="submit">{t("auth.login.login")}</Button>
						</AuthFormActions>
					</AuthForm>
				)
			}
		</Formik>
	);
};

function validate(values) {
	let errors = {};
	if ( !values.username ) errors.username = 'Please type your email!';
	if ( !values.password ) errors.password = 'Please choose a password!';
	return errors;
}

LoginForm.propTypes = {
	history: PropTypes.object.isRequired
};

export default withI18n(LoginForm);