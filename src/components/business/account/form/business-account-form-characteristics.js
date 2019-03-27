import React from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import { SelectField } from 'components/fields';
import { CommonsUtils } from 'utils';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';

const initialValuesDefaults = {
	types: [],
	languages: [],
	workingAreas: []
};

const BusinessAccountFormCharacteristics = ({t, history}) => {

	function onSubmit(values) {
		history.push("/profile/licence");
	}

	return (
		<Formik
			initialValues={initialValuesDefaults}
			onSubmit={onSubmit}>
			{
				() => (
					<Form>
						<h1>Characteristics</h1>
						<Field
							name="types"
							label="Type"
							options={CommonsUtils.BUSINESS_ACCOUNT_TYPES}
							labelProp="descr"
							valueProp="code"
							multiple={true}
							component={SelectField} />
						<Field
							name="languages"
							label="Language"
							options={CommonsUtils.LANGUAGES}
							labelProp="descr"
							valueProp="code"
							multiple={true}
							component={SelectField} />
						<Field
							name="workingAreas"
							label="Working Area"
							options={CommonsUtils.WORKING_AREAS}
							labelProp="descr"
							valueProp="code"
							multiple={true}
							component={SelectField} />
						<BusinessAccountFormButtons onBack={() => history.push("/profile/photo")} showNext={true} />
					</Form>
				)
			}
		</Formik>
	)
};

export default React.memo(withI18n(BusinessAccountFormCharacteristics));