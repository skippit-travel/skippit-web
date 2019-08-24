import PropTypes from "prop-types";
import React, { useMemo, useCallback } from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import { ajaxService, Backend } from 'actions';
import { CommonsUtils } from 'utils';
import { SelectField } from 'components/fields';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';

const BusinessAccountFormCharacteristics = ({initialValues, languages = [], areaGroups = [], workingAreas = [], updateAccount, history, t}) => {

	const onBack = useCallback(() => history.push("/profile/photo"), [history]);
	const onSkip = useCallback(() => history.push("/profile/licence"), [history]);

	const areaGroupsOptions = useMemo(() => areaGroups.map(ag => ({value:ag.id, label:t(ag.code)})), [areaGroups, t]);

	async function onSubmit(values) {
		const valuesNew = {
			...values,
			languages: [...values.languages],
			areaGroups: [...values.areaGroups],
			// workingAreas: [...values.workingAreas]
		};
		valuesNew.languages = valuesNew.languages.map(lang => ({id:lang}));
		valuesNew.areaGroups = valuesNew.areaGroups.map(ag => ({id:ag}));
		await ajaxService.put(Backend.BUSINESS_ACCOUNT_CHARACTERISTICS, valuesNew);
		updateAccount(valuesNew);
		history.push("/profile/licence");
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
						<h1>Characteristics</h1>
						<Field
							name="types"
							label={t("business.account.type")}
							options={CommonsUtils.BUSINESS_ACCOUNT_TYPES}
							labelProp="descr"
							valueProp="code"
							multiple={true}
							component={SelectField} />
						<Field
							name="languages"
							label={t("business.account.language")}
							options={languages}
							labelProp="descr"
							valueProp="id"
							multiple={true}
							component={SelectField} />

						<Field
							name="areaGroups"
							label={t("business.account.working.area")}
							options={areaGroupsOptions}
							multiple={true}
							component={SelectField} />
						<BusinessAccountFormButtons onBack={onBack} onSkip={onSkip} />
					</Form>
				)
			}
		</Formik>
	)
};

function validate(values) {
	let errors = {};
	if ( values.types.length === 0 ) errors.types = 'Select at least one type!';
	if ( values.languages.length === 0 ) errors.languages = 'Select at least one language!';
	if ( values.areaGroups.length === 0 ) errors.areaGroups = 'Select at least one working area!';
	return errors;
}

BusinessAccountFormCharacteristics.propTypes = {
	initialValues: PropTypes.object.isRequired,
	languages: PropTypes.array,
	workingAreas: PropTypes.array,
	updateAccount: PropTypes.func.isRequired,
	history: PropTypes.object.isRequired
};

export default React.memo(withI18n(BusinessAccountFormCharacteristics));