import { useState, useEffect, useCallback } from 'react';
import { Backend, get, del } from 'actions/backend';
import EmailTemplates from 'components/business/admin/email/email-templates';

const EmailTemplatesWrapper = ({ match }) => {
	const [templates, setTemplates] = useState(undefined);

	const onDelete = useCallback((key) => {
		del(Backend.EMAIL_TEMPLATES, key)
			.then(_ => setTemplates(state => state.filter(temp => temp.key !== key)))
	}, []);

	useEffect(() => {
		get(Backend.EMAIL_TEMPLATES)
			.then(res => setTemplates(res.data));
	}, []);

	return (
		<EmailTemplates
			templates={templates}
			onDelete={onDelete}
			match={match}
		/>
	)
}

export default EmailTemplatesWrapper;