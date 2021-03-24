// @flow
import { useMemo, useState, useEffect, useCallback } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import { Backend, get, post, put } from 'actions/backend';
import { notificationService } from 'components/general/notification';
import EmailTemplateTest from 'components/business/admin/email/email-template-test';

const InitialValues = {
	email: "",
	locale: "",
	params: []
}

const transformValues = values => {
	const valuesTemp = cloneDeep(values);
	valuesTemp.params = valuesTemp.params.map(param => {
		if ( param.value.includes("[") && param.value.includes("]") ) {
			return ({ key: param.key, value: JSON.parse(param.value) })
		}
		return param;
	});
	return valuesTemp;
}

const transformToFormFormat = test => {
	if ( !test ) return {};
	const testTmp = cloneDeep(test);
	testTmp.params = testTmp.params.map(param => param.value.constructor === Array
		? ({key: param.key, value: JSON.stringify(param.value)})
		: param
	);
	return testTmp;
}

const EmailTemplateTestWrapper = ({ match, location }) => {
	const [template, setTemplate] = useState(undefined);
	const [title, setTitle] = useState(undefined);
	const [test, setTest] = useState(undefined);
	const [locales, setLocales] = useState([]);
	const back = useMemo(() => location.state?.from ?? '/cms/email/templates', [location]);

	const onLocaleChange = useCallback(locale => {
		setTitle(template?.details[locale]?.subject);
	}, [template]);

	const onSubmit = useCallback((values, config) => {
		if ( !match.params.key ) return;
		const axiosAction = config.context === 'save' ? put : post;
		axiosAction(Backend.EMAIL_TEMPLATES_TEST, transformValues(values), { params: match.params.key })
			.then(res => notificationService.show({
				autoHide: 3000,
				level: "success",
				messages: config.context === 'save' ? ["cms.email.templates.test.save.success"] : ["cms.email.templates.test.send.success"]
			}));
	}, [match.params.key]);

	useEffect(() => {
		if ( match.params.key ) {
			get(Backend.EMAIL_TEMPLATES, match.params.key)
				.then(res => {
					setTemplate(res.data);
					setTitle(res.data.details[res.data.test?.locale ?? Object.keys(res.data.details ?? {})[0]].subject);
					setLocales(Object.keys(res.data?.details ?? {}).map(locale => ({label: locale, value: locale})));

					const test = res.data.test
						? { ...InitialValues, ...transformToFormFormat(res.data.test)}
						: InitialValues;
					test.locale = Object.keys(res.data.details ?? {})[0];
					setTest(test);
				});
		}
	}, [match.params]);

	if ( !test ) return null;
	return (
		<EmailTemplateTest
			title={title}
			back={back}
			locales={locales}
			initialValues={test}
			onSubmit={onSubmit}
			onLocaleChange={onLocaleChange}
		/>
	)
}

export default EmailTemplateTestWrapper;