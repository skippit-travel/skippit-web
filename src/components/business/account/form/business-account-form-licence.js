import React, { useState, useEffect } from 'react';
import withI18n from 'hoc/with-i18n';
import { ajaxService, Backend } from 'actions';
import { Formik, Form, Field } from 'formik';
import { SelectField } from 'components/fields';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';

const initialValuesDefaults = {
	licences: []
};

const BusinessAccountFormLicence = ({t, history}) => {
	const [licences, setLicences] = useState([]);
	useEffect(() => {
		async function fetchLicences() {
			const res = await ajaxService.get(Backend.LICENCES);
			setLicences(res);
		}
		fetchLicences();
	}, []);

	function onSubmit(values) {
		history.push("/profile/character");
	}

	return (
		<Formik
			initialValues={initialValuesDefaults}
			onSubmit={onSubmit}>
			{
				() => (
					<Form>
						<h1>Licence</h1>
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
						<BusinessAccountFormButtons onBack={() => history.push("/profile/characteristics")} showNext={true} />
					</Form>
				)
			}
		</Formik>
	)
};

export default React.memo(withI18n(BusinessAccountFormLicence));