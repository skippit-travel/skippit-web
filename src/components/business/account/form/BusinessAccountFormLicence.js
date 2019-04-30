import React from 'react';
import withI18n from 'hoc/with-i18n';
import { ajaxService, Backend } from 'actions';
import { Formik, Form, Field } from 'formik';
import { SelectField } from 'components/fields';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';
import PropTypes from "prop-types";

const BusinessAccountFormLicence = ({initialValues, licences, updateAccount, history, t}) => {

	function onBack() {
		history.push("/profile/characteristics");
	}

	function onSkip() {
		history.push("/profile/character");
	}

	async function onSubmit(values) {
		const valuesNew = {
			...values,
			licences: [...values.licences]
		};
		valuesNew.licences = valuesNew.licences.map(l => ({id:l}));
		await ajaxService.put(Backend.BUSINESS_ACCOUNT_LICENCE, valuesNew);
		updateAccount(valuesNew);
		history.push("/profile/character");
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
						<h1>Licence</h1>
						{
							licences &&
							<Field
								name="licences"
								label={t("business.account.licence")}
								options={licences}
								labelProp="descr"
								valueProp="id"
								multiple={true}
								component={SelectField}/>
						}
						<BusinessAccountFormButtons onBack={onBack} onSkip={onSkip}/>
					</Form>
				)
			}
		</Formik>
	)
};

function validate(values) {
	let errors = {};
	if ( values.licences.length === 0 ) errors.licences = 'Select at least one licence!';
	return errors;
}

BusinessAccountFormLicence.propTypes = {
	initialValues: PropTypes.object.isRequired,
	licences: PropTypes.array,
	updateAccount: PropTypes.func.isRequired,
	history: PropTypes.object.isRequired
};

export default React.memo(withI18n(BusinessAccountFormLicence));