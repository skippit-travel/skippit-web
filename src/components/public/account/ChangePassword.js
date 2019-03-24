import React, { useState, useEffect } from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import { InputField } from 'components/fields';
import Button, { ButtonLink } from 'components/general/button';

const ChangePassword = ({lastChange = '', t}) => {
	const [editing, setEditing] = useState(false);

	function onSubmit(values) {
		// TODO: send change name request
	}

	function onReset() {
		setEditing(false);
	}

	return (
		<section className={`settings-section ${editing && 'settings-section--editing' || ''}`}>
			<label className="settings-section__label">Change Password</label>
			{
				!editing &&
				<>
					<label className="text">Last changed: {lastChange}</label>
					<div className="settings-section__edit">
						<ButtonLink className="edit" type="button" onClick={() => setEditing(true)}>Edit</ButtonLink>
					</div>
				</>
			}
			{
				editing &&
				<Formik
					onSubmit={onSubmit}
					onReset={onReset}>
					{() => (
						<Form>
							<Field
								name="passwordPrev"
								label={t('settings.change.password.old')}
								placeholder={t('settings.change.password.old')}
								component={InputField} />
							<Field
								name="passwordNew"
								label={t('settings.change.password.new')}
								placeholder={t('settings.change.password.new')}
								component={InputField} />
							<Field
								name="passwordRepeat"
								label={t('settings.change.password.repeat')}
								placeholder={t('settings.change.password.repeat')}
								component={InputField} />
							<div className="settings-section__buttons">
								<Button type="submit" className="button button--primary">Save</Button>
								<Button type="reset" className="button button--warning">Cancel</Button>
							</div>
						</Form>
					)}
				</Formik>
			}
		</section>
	);
};

export default withI18n(ChangePassword);