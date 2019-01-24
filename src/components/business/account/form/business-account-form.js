import 'scss/auth/login-form.scss';
import isEmpty from 'lodash/isEmpty';
import React, { PureComponent } from 'react';
import { Formik, Field, FastField } from 'formik';
import withI18n from 'hoc/with-i18n';
import { InputField, SelectField, DatePickerField } from 'components/fields';

const initialValuesDefaults = {
	id: undefined,
	status: undefined,
	firstName: '',
	lastName: '',
	bio: '',
	phone: '',
	birthday: '',
	types: [],
	licences: [],
	languages: [],
	workingAreas: [],
	characters: []
};

class BusinessAccountForm extends PureComponent {

	render() {
		const { businessAccountTypes, licences, languages, characters, workingAreas, initialValues, onSubmit } = this.props;
		return (
			<Formik
				initialValues={initialValues || initialValuesDefaults}
				validate={validate}
				onSubmit={onSubmit}>
				{
					({ handleSubmit, handleChange, handleBlur, values, errors, touched }) => (
						<form className="login-form" onSubmit={handleSubmit}>
							<Field name="firstName" label={this.props.t('user.firstName')} placeholder={this.props.t('user.firstName')} component={InputField} />
							<Field name="lastName" label={this.props.t('user.lastName')} placeholder={this.props.t('user.lastName')} component={InputField} />
							<FastField name="bio" label="Bio" placeholder="Bio" component={InputField} />
							<FastField name="phone" label="Phone" placeholder="Phone" component={InputField} />
							<FastField name="birthday" label="Birthday" placeholder="Birthday" autoOk clearable component={DatePickerField} />
							{
								businessAccountTypes &&
								<Field
									name="types"
									label="Type"
									options={businessAccountTypes}
									labelProp="descr"
									valueProp="code"
									multiple={true}
									component={SelectField} />
							}
							{
								licences &&
								<Field
									name="licences"
									label="Licence"
									options={licences}
									labelProp="descr"
									valueProp="id"
									multiple={true}
									component={SelectField} />
							}
							{
								languages &&
								<Field
									name="languages"
									label="Language"
									options={languages}
									labelProp="descr"
									valueProp="id"
									multiple={true}
									component={SelectField} />
							}
							{
								characters &&
								<Field
									name="characters"
									label="Character"
									options={characters}
									labelProp="descr"
									valueProp="id"
									multiple={true}
									component={SelectField} />
							}
							{
								workingAreas &&
								<Field
									name="workingAreas"
									label="Working Area"
									options={workingAreas}
									labelProp="descr"
									valueProp="id"
									multiple={true}
									component={SelectField} />
							}

							<button type="submit">Save</button>
						</form>
					)
				}
			</Formik>
		);
	}
}

function validate(values) {
	let errors = {};
	if ( !values.firstName ) errors.firstName = 'First name is required!';
	if ( !values.lastName ) errors.lastName = 'Last is required!';
	if ( !values.bio ) errors.bio = 'Bio is required!';
	if ( !values.phone ) errors.phone = 'Phone is required!';
	if ( !values.birthday ) errors.birthday = "Birthday is required!";
	if ( !values.types || isEmpty(values.types) ) errors.types = 'Type is required!';
	if ( !values.licences || isEmpty(values.licences) ) errors.licences= 'Licences is required!';
	if ( !values.languages || isEmpty(values.languages) ) errors.languages = 'Languages is required!';
	if ( !values.characters || isEmpty(values.characters) ) errors.characters = 'Characters is required!';
	if ( !values.workingAreas || isEmpty(values.workingAreas) ) errors.workingAreas = 'Working Areas is required!';
	return errors;
}

export default withI18n(BusinessAccountForm);