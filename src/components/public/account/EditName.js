import PropTypes from 'prop-types';
import React, { useState } from 'react';
import withI18n from 'hoc/with-i18n';
import { Formik, Form, Field } from 'formik';
import { InputField } from 'components/fields';
import Button, { ButtonLink } from 'components/general/button';

const EditName = ({firstName = '', lastName = '', onSubmit, t}) => {
	const [editing, setEditing] = useState(false);
	return (
		<section className={`settings-section ${editing ? 'settings-section--editing' : ''}`}>
			<label className="settings-section__label">{t('settings.name')}</label>
			{
				!editing &&
				<>
					<label className="text">{firstName} {lastName}</label>
					<div className="settings-section__edit">
						<ButtonLink className="edit" type="button" onClick={() => setEditing(true)}>Edit</ButtonLink>
					</div>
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
							<div className="settings-section__buttons">
								<Button type="submit">Save</Button>
								<Button type="reset">Cancel</Button>
							</div>
						</Form>
					)}
				</Formik>
			}
		</section>
	);
};

EditName.propTypes = {
	firstName: PropTypes.string,
	lastName: PropTypes.string,
	onSubmit: PropTypes.func.isRequired
};

export default withI18n(EditName);