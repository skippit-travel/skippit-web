import { Helmet } from 'react-helmet';
import { Route, Switch } from "react-router-dom";
import EmailTemplatesWrapper from 'components/business/admin/email/email-templates-wrapper';
import EmailTemplateFormWrapper from 'components/business/admin/email/email-template-form-wrapper';
import EmailTemplateTestWrapper from 'components/business/admin/email/email-template-test-wrapper';

const EmailTemplatesRouter = () => (
	<>
		<Helmet>
			<title>{`Email Templates | Experly for Business`}</title>
		</Helmet>
		<Switch>
			<Route path="/cms/email/templates/test/:key" component={EmailTemplateTestWrapper} />
			<Route path="/cms/email/templates/create" component={EmailTemplateFormWrapper} />
			<Route path="/cms/email/templates/:key" component={EmailTemplateFormWrapper} />
			<Route path="/cms/email/templates" component={EmailTemplatesWrapper} />
		</Switch>
	</>
)

export default EmailTemplatesRouter;