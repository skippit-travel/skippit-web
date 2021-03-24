// @flow
import { useRef, useCallback } from 'react';
import { Formik, Form, FieldArray } from 'formik';
import Icon from 'components/general/icon';
import { ButtonLink } from 'components/general/link';
import { Button, LinkButton } from 'components/general/button';
import { ElyTextField, ElySelectField } from 'components/general/input/fields';
import "scss/components/business/admin/email/email-template-test.scss";

type EmailTemplateTestProps = {
	title: ?Object,
	back: string,
	locales: Array,
	initialValues: ?Object,
	onSubmit: Object => void,
	onLocaleChange: string => void
}

const EmailTemplateTest = ({ title, back, locales, initialValues, onSubmit, onLocaleChange }: EmailTemplateTestProps) => {
	const context = useRef();

	const onSubmitLocal = useCallback(values => {
		onSubmit(values, { context: context.current });
	}, [onSubmit]);

	const onSaveLocal = useCallback(submitForm => () => {
		context.current = "save";
		submitForm();
	}, []);

	const onTestLocal = useCallback(submitForm => () => {
		context.current = "test";
		submitForm();
	}, []);

	return (
		<Formik
			initialValues={initialValues}
			validate={validate}
			onSubmit={onSubmitLocal}
			enableReinitialize={true}
		>
			{
				({ values, errors, submitForm }) => (
					<Form className="email-template-test">
						<h2 className="email-template-test__title">{title}</h2>
						<div className="email-template-test__email-locale">
							<ElyTextField
								name="email"
								label="Test Email"
								required={true}
								className="field-email"
							/>
							<div className="field-locale">
								<ElySelectField
									name="locale"
									label="Locale"
									options={locales}
									required={true}
									onChange={onLocaleChange}
								/>
							</div>
						</div>
						<FieldArray
							name="params"
							render={arrayHelpers => (
								<div className="email-template-test__params">
									<div className="email-template-test__params__header">
										<label className="title">Params</label>
										<LinkButton onClick={() => arrayHelpers.push({key:'', value:''})} className="add">
											<Icon code="add"/>Add parameter
										</LinkButton>
									</div>
									{
										values.params.length === 0 &&
										<div className="email-template-test__params__empty">
											No email params set
										</div>
									}
									{
										values.params.map((param, index) => (
											<div key={index} className="email-template-test__params__item">
												<ElyTextField
													name={`params.${index}.key`}
													label="Key"
													required={true}
													validate={validateKey}
												/>
												<ElyTextField
													name={`params.${index}.value`}
													label="Value"
													required={true}
													validate={validateValue}
												/>
												<button
													type="button"
													onClick={() => arrayHelpers.remove(index)}
													className="delete"
												>
													<Icon code="delete"/>
												</button>
											</div>
										))
									}
								</div>
							)}
						/>
						<div className="email-template-test__buttons">
							<ButtonLink to={back} color="hollow">Back</ButtonLink>
							<Button
								color="secondary"
								onClick={onTestLocal(submitForm)}
								className="email-test"
							>Send Test</Button>
							<Button onClick={onSaveLocal(submitForm)}>Save Test</Button>
						</div>
					</Form>
				)
			}
		</Formik>
	);
}

const validate = values => {
	const errors = {};
	if ( values.email === "" ) {
		errors.email = "Please enter a test email";
	}
	return errors;
}

const validateKey = value => value === '' ? "Param key is mandatory" : undefined;
const validateValue = value => value === '' ? "Param value is mandatory" : undefined;

export default EmailTemplateTest;