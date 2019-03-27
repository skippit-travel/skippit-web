import React, { useState, useEffect } from 'react';
import withI18n from 'hoc/with-i18n';
import { ajaxService, Backend } from 'actions';
import { Formik, Form, Field } from 'formik';
import { SelectField } from 'components/fields';
import BusinessAccountFormButtons from './BusinessAccountFormButtons';

const initialValuesDefaults = {
	characters: []
};

const BusinessAccountFormCharacter = ({t, history}) => {
	const [characters, setCharacters] = useState([]);
	useEffect(() => {
		async function fetchCharacters() {
			const res = await ajaxService.get(Backend.CHARACTERS);
			setCharacters(res);
		}
		fetchCharacters();
	}, []);

	function onSubmit(values) {

	}

	return (
		<Formik
			initialValues={initialValuesDefaults}
			onSubmit={onSubmit}>
			{
				() => (
					<Form>
						<h1>Character</h1>
						{
							characters &&
							<Field
								name="characters"
								label="Character"
								options={characters}
								labelProp="descr"
								valueProp="id"
								multiple={true}
								component={SelectField} />
						}
						<BusinessAccountFormButtons onBack={() => history.push("/profile/licence")} />
					</Form>
				)
			}
		</Formik>
	)
};

export default React.memo(withI18n(BusinessAccountFormCharacter));