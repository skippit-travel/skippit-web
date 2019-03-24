import React from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import { InputField } from 'components/fields';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';

const BusinessAccountFormBasics = ({t, history}) => {

	function onSubmit(values) {
		history.push("/profile/photo")
	}

	return (
		<Formik
			onSubmit={onSubmit}>
			{
				() => (
					<Form>
						<h1>Basics</h1>
						<Field
							name="firstName"
							label={t('user.firstName')}
							placeholder={t('user.firstName')}
							component={InputField}/>
						<BusinessAccountFormButtons showNext={true} />
					</Form>
				)
			}
		</Formik>
	)
};

export default React.memo(withI18n(BusinessAccountFormBasics));