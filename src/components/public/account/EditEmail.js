import PropTypes from 'prop-types';
import React, { useState } from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import { InputField } from 'components/fields';
import Button, { ButtonLink } from 'components/general/button';
import { SettingsSection, SettingsLabel, SettingsEdit, SettingsButtons } from './settings-styled';

const EditEmail = ({email = '', onSubmit, t}) => {
	const [editing, setEditing] = useState(false);
	return (
		<SettingsSection isEditing={editing}>
			<SettingsLabel>{t('settings.email')}</SettingsLabel>
			{
				!editing &&
				<>
					<label>{email}</label>
					<SettingsEdit>
						<ButtonLink className="edit" type="button" onClick={() => setEditing(true)}>Edit</ButtonLink>
					</SettingsEdit>
				</>
			}
			{
				editing &&
				<Formik
					initialValues={{email}}
					onSubmit={onSubmit(setEditing)}
					onReset={() => setEditing(false)}>
					{() => (
						<Form>
							<Field
								name="email"
								label={t('user.email')}
								placeholder={t('user.email')}
								component={InputField} />
							<SettingsButtons>
								<Button type="submit" className="button button--primary">Save</Button>
								<Button type="reset" className="button button--warning">Cancel</Button>
							</SettingsButtons>
						</Form>
					)}
				</Formik>
			}
		</SettingsSection>
	);
};

EditEmail.propTypes = {
	email: PropTypes.string,
	onSubmit: PropTypes.func.isRequired
};

export default withI18n(EditEmail);