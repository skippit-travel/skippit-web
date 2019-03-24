import React from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';

const BusinessAccountFormCharacteristics = ({t, history}) => {

	function onSubmit(values) {
		history.push("/profile/licence");
	}

	return (
		<Formik
			onSubmit={onSubmit}>
			{
				() => (
					<Form>
						<h1>Characteristics</h1>
						<BusinessAccountFormButtons onBack={() => history.push("/profile/photo")} showNext={true} />
					</Form>
				)
			}
		</Formik>
	)
};

export default React.memo(withI18n(BusinessAccountFormCharacteristics));