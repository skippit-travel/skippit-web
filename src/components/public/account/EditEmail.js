import React, { useState } from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import { InputField } from 'components/fields';
import Button, { ButtonLink } from 'components/general/button';

const EditEmail = ({email = '', onSubmit, t}) => {
	const [editing, setEditing] = useState(false);

	function handleSubmit(values) {
		onSubmit(values)
			.then(() => setEditing(false));
	}

	function onReset() {
		setEditing(false);
	}

	return (
		<section className={`settings-section ${editing ? 'settings-section--editing' : ''}`}>
			<label className="settings-section__label">{t('settings.email')}</label>
			{
				!editing &&
				<>
					<label className="text">{email}</label>
					<div className="settings-section__edit">
						<ButtonLink className="edit" type="button" onClick={() => setEditing(true)}>Edit</ButtonLink>
					</div>
				</>
			}
			{
				editing &&
				<Formik
					initialValues={{email}}
					onSubmit={handleSubmit}
					onReset={onReset}>
					{() => (
						<Form>
							<Field
								name="email"
								label={t('user.email')}
								placeholder={t('user.email')}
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

export default withI18n(EditEmail);