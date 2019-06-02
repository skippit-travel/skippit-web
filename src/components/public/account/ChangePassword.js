import PropTypes from 'prop-types';
import React, { useState } from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import { InputField } from 'components/fields';
import Button, { ButtonLink } from 'components/general/button';
import { SettingsSection, SettingsLabel, SettingsEdit, SettingsButtons } from './settings-styled';

const ChangePassword = ({lastChanged = '', onSubmit, t}) => {
	const [editing, setEditing] = useState(false);
	return (
		<SettingsSection isEditing={editing}>
			<SettingsLabel>{t('settings.change.password')}</SettingsLabel>
			{
				!editing &&
				<>
					<label>{`${t('settings.change.password.last')}: ${lastChanged}`}</label>
					<SettingsEdit>
						<ButtonLink className="edit" type="button" onClick={() => setEditing(true)}>Edit</ButtonLink>
					</SettingsEdit>
				</>
			}
			{
				editing &&
				<Formik
					initialValues={{
						passwordPrev: '',
						passwordNew: '',
						passwordRepeat: ''
					}}
					onSubmit={onSubmit(setEditing)}
					onReset={() => setEditing(false)}>
					{() => (
						<Form>
							<Field
								type="password"
								name="passwordPrev"
								label={t('settings.change.password.old')}
								placeholder={t('settings.change.password.old')}
								component={InputField} />
							<Field
								type="password"
								name="passwordNew"
								label={t('settings.change.password.new')}
								placeholder={t('settings.change.password.new')}
								component={InputField} />
							<Field
								type="password"
								name="passwordRepeat"
								label={t('settings.change.password.repeat')}
								placeholder={t('settings.change.password.repeat')}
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

ChangePassword.propTypes = {
	lastChanged: PropTypes.string,
	onSubmit: PropTypes.func.isRequired
};

export default withI18n(ChangePassword);