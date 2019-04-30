import React from 'react';
import withI18n from 'hoc/with-i18n';
import { ajaxService, Backend } from 'actions';
import { Formik, Form, Field } from 'formik';
import { SelectField } from 'components/fields';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';
import PropTypes from "prop-types";

const BusinessAccountFormCharacter = ({initialValues, characters, updateAccount, history, t}) => {

	function onBack() {
		history.push("/profile/licence");
	}

	function onSkip() {
		history.push("/availabilities");
	}

	async function onSubmit(values) {
		const valuesNew = {
			...values,
			characters: [...values.characters]
		};
		valuesNew.characters = valuesNew.characters.map(c => ({id:c}));
		await ajaxService.put(Backend.BUSINESS_ACCOUNT_CHARACTER, valuesNew);
		updateAccount(valuesNew);
		history.push("/availabilities");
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
						<h1>Character</h1>
						{
							characters &&
							<Field
								name="characters"
								label={t("business.account.character")}
								options={characters}
								labelProp="descr"
								valueProp="id"
								multiple={true}
								component={SelectField} />
						}
						<BusinessAccountFormButtons onBack={onBack} onSkip={onSkip} />
					</Form>
				)
			}
		</Formik>
	)
};

function validate(values) {
	let errors = {};
	if ( values.characters.length === 0 ) errors.characters = 'Select at least one character!';
	return errors;
}

BusinessAccountFormCharacter.propTypes = {
	initialValues: PropTypes.object.isRequired,
	characters: PropTypes.array,
	updateAccount: PropTypes.func.isRequired,
	history: PropTypes.object.isRequired
};

export default React.memo(withI18n(BusinessAccountFormCharacter));