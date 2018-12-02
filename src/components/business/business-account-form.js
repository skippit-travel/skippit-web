import 'scss/auth/login-form.scss';
import isEmpty from 'lodash/isEmpty';
import React, { PureComponent } from 'react';
import { connect } from 'react-redux';
import { fetchCommonsLicences, fetchCommonsLanguages, fetchCommonsCharacters, fetchCommonsWorkingAreas } from 'actions/commons'
import { Formik, Field, FastField } from 'formik';
import { InputField, SelectField } from 'components/fields';

const initialValues = {
	id: undefined,
	status: '',
	bio: '',
	phone: '',
	birthday: undefined,
	types: [],
	licences: [],
	languages: [],
	workingAreas: [],
	characters: []
};

const types = [
	{ label: 'Skipper', value: 'SKIPPER' },
	{ label: 'Deckhand', value: 'DECKHAND' },
	{ label: 'Hostess', value: 'HOSTESS' }
];

class BusinessAccountForm extends PureComponent {

	componentDidMount() {
		this.props.fetchCommonsLicences();
		this.props.fetchCommonsLanguages();
		this.props.fetchCommonsCharacters();
		this.props.fetchCommonsWorkingAreas();
	}

	onSubmit(values, { setSubmitting }) {
		this.props.login(values.username, values.password, () => this.props.history.push('/'));
	};

	render() {
		const { licences, languages, characters, workingAreas } = this.props;
		return (
			<Formik
				initialValues={initialValues}
				validate={validate}
				onSubmit={this.onSubmit.bind(this)}>
				{
					({ handleSubmit, handleChange, handleBlur, values, errors, touched }) => (
						<form className="login-form" onSubmit={handleSubmit}>
							<FastField name="bio" label="Bio" placeholder="Bio" component={InputField} />
							<FastField name="phone" label="Phone" placeholder="Phone" component={InputField} />
							{/*<FastField name="birthday" placeholder="Email" component={TextField} />*/}
							<FastField name="types" label="Type" placeholder="Type" options={types} multiple={true} component={SelectField} />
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
	if ( !values.bio ) errors.bio = 'Bio is required!';
	if ( !values.phone ) errors.phone = 'Phone is required!';
	if ( !values.types || isEmpty(values.types) ) errors.types = 'Type is required!';
	if ( !values.licences || isEmpty(values.licences) ) errors.licences= 'Licences is required!';
	if ( !values.languages || isEmpty(values.languages) ) errors.languages = 'Languages is required!';
	if ( !values.characters || isEmpty(values.characters) ) errors.characters = 'Characters is required!';
	if ( !values.workingAreas || isEmpty(values.workingAreas) ) errors.workingAreas = 'Working Areas is required!';
	return errors;
}

function mapStateToProps({ licences, languages, characters, workingAreas }) {
	return { licences, languages, characters, workingAreas };
}

export default connect(mapStateToProps, { fetchCommonsLicences, fetchCommonsLanguages, fetchCommonsCharacters, fetchCommonsWorkingAreas })(BusinessAccountForm);