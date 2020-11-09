import PropTypes from 'prop-types';
import React, { useState } from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import { InputField } from 'components/fields';
import Button, { ButtonLink } from 'components/general/button';
import { SettingsSection, SettingsLabel, SettingsEdit, SettingsButtons } from './settings-styled';

const EditName = ({firstName = '', lastName = '', onSubmit, t}) => {
	const [editing, setEditing] = useState(false);
	return (
		<SettingsSection isEditing={editing}>
			<SettingsLabel>{t('settings.name')}</SettingsLabel>
			{
				!editing &&
				<>
					<label>{firstName} {lastName}</label>
					<SettingsEdit>
						<ButtonLink className="edit" type="button" onClick={() => setEditing(true)}>Edit</ButtonLink>
					</SettingsEdit>
				</>
			}
			{
				editing &&
				<Formik
					initialValues={{firstName, lastName}}
					onSubmit={onSubmit(setEditing)}
					onReset={() => setEditing(false)}>
					{() => (
						<Form>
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
							<SettingsButtons>
								<Button type="submit">Save</Button>
								<Button type="reset">Cancel</Button>
							</SettingsButtons>
						</Form>
					)}
				</Formik>
			}
		</SettingsSection>
	);
};

EditName.propTypes = {
	firstName: PropTypes.string,
	lastName: PropTypes.string,
	onSubmit: PropTypes.func.isRequired
};

export default withI18n(EditName);