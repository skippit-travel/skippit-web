import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import { login } from 'actions/auth';
import { Formik, FastField } from 'formik';
import Button from 'components/general/button';
import InputField from 'components/fields/input';

import 'scss/auth/auth.scss';

class LoginForm extends PureComponent {

	onSubmit = (values, { setSubmitting }) => this.props.login(values.username, values.password, path => this.props.history.push(path));
	render() {
		return (
			<Formik
				initialValues={{ username: '', password: '' }}
				validate={validate}
				onSubmit={this.onSubmit}>
				{
					({ handleSubmit, handleChange, handleBlur, values, errors, touched }) => (
						<form className="auth" onSubmit={handleSubmit}>
							<h2>Sign In</h2>
							<FastField
								type="email"
								name="username"
								label="Email"
								placeholder="Email"
								component={InputField}/>
							<FastField
								type="password"
								name="password"
								label="Password"
								placeholder="Password"
								component={InputField}/>
							<div className="auth__actions">
								<Button type="submit">Login</Button>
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

export default connect(null, {login})(LoginForm);