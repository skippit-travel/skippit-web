import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import { EmailTemplateShape } from 'utils/shapes/cms/email-shapes';
import LayoutCms from 'components/layout/cms/LayoutCms';
import EmailTemplates from 'components/cms/email/email-templates';

// export async function getStaticProps() {
//   const res = await ajaxService.get(Backend.CMS_EMAIL_TEMPLATES, null, { showLoading: false });
//   return {
//     props: { data: res.data },
//   };
// }

const EmailTemplatesPage = ({ data }) => {
  const { t } = useI18n();
  const [templates, setTemplates] = useState(data);
  // useEffect(() => {
  //   ajaxService.get(Backend.CMS_EMAIL_TEMPLATES)
  //     .then(res => setTemplates(res.data));
  // }, []);

  function onDelete(id) {
    ajaxService.del(Backend.CMS_EMAIL_TEMPLATES, id)
      .then(() => setTemplates(state => state.filter(temp => temp.id !== id)));
  }

  return (
    <LayoutCms>
      <EmailTemplates
        templates={templates}
        onDelete={onDelete}
        t={t}
      />
    </LayoutCms>
  );
};

EmailTemplatesPage.propTypes = {
  data: PropTypes.arrayOf(EmailTemplateShape),
};

EmailTemplatesPage.defaultProps = {
  data: [{
    id: 1,
    event: 'REGISTER',
    translations: [{ subject: 'Some subject here' }]
  }],
};

export default withAuth(EmailTemplatesPage, [Permission.ADMIN_AUTHORITY]);
