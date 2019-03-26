import React from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import { DatePickerField, InputField } from 'components/fields';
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
							component={InputField} />
						<Field
							name="lastName"
							label={t('user.lastName')}
							placeholder={t('user.lastName')}
							component={InputField} />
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
						<BusinessAccountFormButtons showNext={true} />
					</Form>
				)
			}
		</Formik>
	)
};

export default React.memo(withI18n(BusinessAccountFormBasics));