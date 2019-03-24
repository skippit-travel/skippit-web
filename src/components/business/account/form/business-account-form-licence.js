import React from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';

const BusinessAccountFormLicence = ({t, history}) => {

	function onSubmit(values) {
		history.push("/profile/character");
	}

	return (
		<Formik
			onSubmit={onSubmit}>
			{
				() => (
					<Form>
						<h1>Licence</h1>
						<BusinessAccountFormButtons onBack={() => history.push("/profile/characteristics")} showNext={true} />
					</Form>
				)
			}
		</Formik>
	)
};

export default React.memo(withI18n(BusinessAccountFormLicence));