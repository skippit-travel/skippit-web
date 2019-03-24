import React, { useState, useEffect } from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import { InputField } from 'components/fields';
import Button, { ButtonLink } from 'components/general/button';

const EditEmail = ({email = '', t}) => {
	const [editing, setEditing] = useState(false);

	function onSubmit(values) {
		// TODO: send change name request
	}

	function onReset() {
		setEditing(false);
	}

	return (
		<section className={`settings-section ${editing && 'settings-section--editing' || ''}`}>
			<label className="settings-section__label">Email</label>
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
					onSubmit={onSubmit}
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