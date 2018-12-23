import 'scss/auth/register-form.scss';
import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import { register } from 'actions/auth';
import { Formik, FastField } from 'formik';
import { InputField } from 'components/fields';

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
						<form className="register-form" onSubmit={handleSubmit}>
							<div>
								<FastField type="email" name="email" placeholder="Email"/>
								{errors.email && touched.email && errors.email}
							</div>
							<div>
								<FastField name="firstName" label="First Name" placeholder="First Name" component={InputField}/>
								{errors.email && touched.email && errors.email}
							</div>
							<div>
								<FastField name="lastName" label="Last Name" placeholder="Last Name" component={InputField}/>
								{errors.email && touched.email && errors.email}
							</div>
							<div>
								<FastField type="password" name="password" placeholder="Password"/>
								{errors.password && touched.password && errors.password}
							</div>
							<div>
								<FastField type="password" name="passwordRepeat" placeholder="Repeat password"/>
								{errors.passwordRepeat && touched.passwordRepeat && errors.passwordRepeat}
							</div>
							<button type="submit">Register</button>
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

export default connect(null, { register })(RegisterForm);