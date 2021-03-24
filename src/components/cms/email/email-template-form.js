// @flow
import { useState, useCallback } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import { Formik, Form } from 'formik';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Icon from 'components/general/icon';
import { ButtonLink } from 'components/general/link';
import { Button } from 'components/general/button';
import { ElyTextField, ElySelectField } from 'components/general/input/fields';
import "scss/components/business/admin/email/email-template-form.scss";

// AceEditor imports
import AceEditor from 'react-ace';
import "ace-builds/webpack-resolver";
import "ace-builds/src-noconflict/mode-html";
import "ace-builds/src-noconflict/theme-monokai";
import "ace-builds/src-noconflict/ext-language_tools";
// End AceEditor imports

const InitialDetails = {
	subject: "",
	body: ""
}
const InitialValues = {
	event: "",
	details: {
		en: InitialDetails
	},
}

type Props = {
	locales: Array<string>,
	events: Array<string>,
	template: ?Object,
	goToTest: Object,
	onSubmit: Object => void
};

const EmailTemplateForm = ({ locales, events, template, goToTest, onSubmit }: Props): React$Node => {
	const [tab, setTab] = useState(Object.keys(template?.details ?? {})[0] ?? "en");
	const [addOpen, setAddOpen] = useState(false);

	const deleteLang = useCallback((values, setFieldValue) => () => {
		const isLast = Object.keys(values?.details ?? {}).length === 1;
		if ( isLast ) {
			setFieldValue('details.en', InitialDetails);
			setTab("en");
		}
		else {
			const detailsClone = cloneDeep(values?.details);
			delete detailsClone[tab];
			setFieldValue('details', detailsClone);
			setTab(Object.keys(values?.details).filter(key => tab !== key)[0]);
		}
	}, [tab]);

	const addLang = useCallback((locale, setFieldValue) => () => {
		setAddOpen(false);
		setFieldValue(`details.${locale}`, InitialDetails);
	}, []);

	return (
		<Formik
			initialValues={template ? {...InitialValues, ...template} : InitialValues}
			validate={validate}
			onSubmit={onSubmit}
			enableReinitialize={true}
		>
			{
				({ values, setFieldValue }) => (
					<Form className="email-template-form">
						<div className="email-template-form__field">
							<ElySelectField
								name="event"
								label="Event"
								options={events}
								required={true}
							/>
						</div>
						<div className="email-template-form__lang">
							<Tabs
								value={tab}
								onChange={(e, selected) => setTab(selected)}
								className="email-template-form__lang__tabs"
							>
								{
									Object.keys(values.details).map(key => (
										<Tab key={key} label={key} value={key} />
									))
								}
							</Tabs>
							<div className="email-template-form__lang__actions">
								<Button onClick={deleteLang(values, setFieldValue)} styling="small" color="warning" className="delete-trigger">
									<Icon code="delete" />
									Delete language
								</Button>
								<Button onClick={() => setAddOpen(state => !state)} styling="small" className="add-trigger">
									<Icon code="add"/>
									Add language
								</Button>
								{
									addOpen &&
									<ul className="add-ul">
										{
											locales
												.filter(locale => !Object.keys(values?.details ?? {}).includes(locale))
												.map(locale => (
													<li key={locale} className="add-li">
														<button onClick={addLang(locale, setFieldValue)} className="add-button">{locale}</button>
													</li>
												))
										}
									</ul>
								}
							</div>
						</div>
						<div>
							<ElyTextField
								name={`details.${tab}.subject`}
								label="Subject"
								required={true}
								className="email-template-form__field"
							/>
							<label htmlFor="email-template-body">Body</label>
							<AceEditor
								placeholder="Email template body"
								mode="html"
								theme="monokai"
								name="email-template-body"
								onChange={value => setFieldValue(`details.${tab}.body`, value)}
								fontSize={15}
								showGutter={true}
								showPrintMargin={false}
								highlightActiveLine={true}
								value={values?.details[tab]?.body}
								width="auto"
								setOptions={{
									enableBasicAutocompletion: true,
									enableLiveAutocompletion: true,
									enableSnippets: false,
									showLineNumbers: true,
									tabSize: 4,
								}}
							/>
						</div>

						<div className="email-template-form__buttons">
							<ButtonLink
								to="/cms/email/templates"
								color="hollow"
							>
								Back
							</ButtonLink>
							<ButtonLink
								to={goToTest}
								color="secondary"
								className="email-test"
							>
								Go to Test
							</ButtonLink>
							<Button type="submit">Save</Button>
						</div>
					</Form>
				)
			}
		</Formik>
	);
}

const validate = values => {
	const errors = {};
	if ( values.event === "" ) {
		errors.event = "Please select an Event";
	}
	if ( !values.details.en ) {
		errors.details = "English translation is mandatory"
	}
	else {
		const details = {};
		Object.entries(values?.details ?? {})
			.forEach(([key, value]) => {
				if ( value.subject === "" ) {
					details[key] = { subject: "Please enter Subject" };
				}
			})
		if ( Object.keys(details).length > 0 ) {
			errors.details = details;
		}
	}
	return errors;
}

export default EmailTemplateForm;