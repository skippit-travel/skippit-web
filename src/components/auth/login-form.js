import 'scss/auth/login-form.scss';
import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import { login } from 'actions/auth';
import { Formik, FastField } from 'formik';

class LoginForm extends PureComponent {

	onSubmit(values, { setSubmitting }) {
		this.props.login(values.username, values.password, path => this.props.history.push(path));
	};

	render() {
		return (
			<Formik
				initialValues={{ username: '', password: '' }}
				validate={validate}
				onSubmit={this.onSubmit.bind(this)}>
				{
					({ handleSubmit, handleChange, handleBlur, values, errors, touched }) => (
						<form className="login-form" onSubmit={handleSubmit}>
							<div>
								<FastField type="email" name="username" placeholder="Email" />
								{errors.username && touched.username && errors.username}
							</div>
							<div>
								<FastField type="password" name="password" placeholder="Password" />
								{errors.password && touched.password && errors.password}
							</div>
							<button type="submit">Login</button>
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