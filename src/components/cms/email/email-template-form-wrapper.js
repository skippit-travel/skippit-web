// @flow
import { useMemo, useState, useEffect, useCallback } from 'react';
import { Backend, get, post, put } from 'actions/backend';
import { HttpResponseCode } from 'utils/variables';
import { notificationService } from 'components/general/notification';
import EmailTemplateForm from 'components/business/admin/email/email-template-form';

type EmailTemplateFormWrapperProps = {
	match: Object,
	history: Object
}

const EmailTemplateFormWrapper = ({ match, history }: EmailTemplateFormWrapperProps) => {
	const [locales, setLocales] = useState([]);
	const [events, setEvents] = useState([]);
	const [template, setTemplate] = useState(undefined);

	const goToTest = useMemo(() => ({
		pathname: `/cms/email/templates/test/${template?.key}`,
		state: {from:match.url}
	}), [template, match]);

	const onSubmit = useCallback(values => {
		const axiosAction = match.params.key ? put : post;
		axiosAction(Backend.EMAIL_TEMPLATES, values, { showErrors: false })
			.then(() => history.push("/cms/email/templates"))
			.catch(err => {
				if ( HttpResponseCode.CONFLICT === err?.response?.status ) {
					notificationService.show({
						autoHide: 3000,
						level: "error",
						title: "Error",
						messages: ["cms.email.templates.save.conflict"]
					});
				}
			});
	}, [match.params, history]);

	useEffect(() => {
		get(Backend.COMMONS_LOCALES)
			.then(res => setLocales(res.data));

		get(Backend.EMAIL_EVENTS)
			.then(res => setEvents(res.data.map(event => ({label: event, value: event}))));

		if ( match.params.key ) {
			get(Backend.EMAIL_TEMPLATES, match.params.key)
				.then(res => setTemplate(res.data));
		}
	}, [match.params]);

	return (
		<EmailTemplateForm
			locales={locales}
			events={events}
			template={template}
			goToTest={goToTest}
			onSubmit={onSubmit}
		/>
	)
}

export default EmailTemplateFormWrapper;