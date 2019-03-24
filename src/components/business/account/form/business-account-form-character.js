import React from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';

const BusinessAccountFormCharacter = ({t, history}) => {

	function onSubmit(values) {

	}

	return (
		<Formik
			onSubmit={onSubmit}>
			{
				() => (
					<Form>
						<h1>Character</h1>
						<BusinessAccountFormButtons onBack={() => history.push("/profile/licence")} />
					</Form>
				)
			}
		</Formik>
	)
};

export default React.memo(withI18n(BusinessAccountFormCharacter));