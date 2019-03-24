import React from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';

const BusinessAccountFormProfilePhoto = ({t, history}) => {

	function onSubmit(values) {
		history.push("/profile/characteristics")
	}

	return (
		<Formik
			onSubmit={onSubmit}>
			{
				() => (
					<Form>
						<h1>Profile Photo</h1>
						<BusinessAccountFormButtons onBack={() => history.push("/profile/basics")} showNext={true} />
					</Form>
				)
			}
		</Formik>
	)
};

export default React.memo(withI18n(BusinessAccountFormProfilePhoto));