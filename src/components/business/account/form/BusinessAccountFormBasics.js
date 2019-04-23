import React from 'react';
import PropTypes from 'prop-types';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import { ajaxService, Backend } from 'actions';
import { DatePickerField, InputField } from 'components/fields';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';

const BusinessAccountFormBasics = ({initialValues, updateAccount, history, t}) => {

	function onSkip() {
		history.push("/profile/photo");
	}

	async function onSubmit(values) {
		await ajaxService.put(Backend.BUSINESS_ACCOUNT_BASICS, values);
		updateAccount(values);
		history.push("/profile/photo");
	}

	return (
		<Formik
			initialValues={initialValues}
			validate={validate}
			onSubmit={onSubmit}
			enableReinitialize={true}>
			{
				() => (
					<Form>
						<h1>Basics</h1>
						{/*<Field*/}
						{/*	name="firstName"*/}
						{/*	label={t('user.firstName')}*/}
						{/*	placeholder={t('user.firstName')}*/}
						{/*	component={InputField} />*/}
						{/*<Field*/}
						{/*	name="lastName"*/}
						{/*	label={t('user.lastName')}*/}
						{/*	placeholder={t('user.lastName')}*/}
						{/*	component={InputField} />*/}
						<Field
							name="bio"
							label={t("user.bio")}
							placeholder={t("user.bio")}
							component={InputField} />
						<Field
							name="phone"
							label={t("user.phone")}
							placeholder={t("user.phone")}
							component={InputField} />
						<Field
							name="birthday"
							label={t("user.birthday")}
							placeholder={t("user.birthday")}
							component={DatePickerField}
							autoOk clearable/>
						<BusinessAccountFormButtons onSkip={onSkip} />
					</Form>
				)
			}
		</Formik>
	)
};

function validate(values) {
	let errors = {};
	if ( !values.firstName ) errors.firstName = 'First name is required!';
	if ( !values.lastName ) errors.lastName = 'Last is required!';
	if ( !values.bio ) errors.bio = 'Bio is required!';
	if ( !values.phone ) errors.phone = 'Phone is required!';
	if ( !values.birthday ) errors.birthday = "Birthday is required!";
	return errors;
}

BusinessAccountFormBasics.propTypes = {
	initialValues: PropTypes.object.isRequired,
	updateAccount: PropTypes.func.isRequired,
	history: PropTypes.object.isRequired
};

export default React.memo(withI18n(BusinessAccountFormBasics));