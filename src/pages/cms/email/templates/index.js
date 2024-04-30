import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import useI18n from 'i18n/useI18n';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import { EmailTemplateShape } from 'utils/shapes/cms/email-shapes';
import LayoutCms from 'components/layout/cms/LayoutCms';
import EmailTemplates from 'components/cms/email/EmailTemplates';

// export async function getStaticProps() {
//   // const res = await ajaxService.get(Backend.CMS_EMAIL_TEMPLATES, null, { showLoading: false });
//   const res = await ajaxService.get({ url: 'http://localhost:8080/admin/email/templates' }, null, { showLoading: false });
//   return {
//     props: { data: res.data },
//   };
// }

const EmailTemplatesPage = ({ data = [] }) => {
  const { t } = useI18n();
  const [events, setEvents] = useState([]);
  const [templates, setTemplates] = useState(data);

  useEffect(() => {
    ajaxService.get(Backend.CMS_EMAIL_EVENTS, { filter: 'nonset' })
      .then(res => setEvents(res.data));

    ajaxService.get(Backend.CMS_EMAIL_TEMPLATES)
      .then(res => setTemplates(res.data));
  }, []);

  function onDelete(id) {
    ajaxService.delete(Backend.CMS_EMAIL_TEMPLATES, id)
      .then(() => setTemplates(state => state.filter(temp => temp.id !== id)));
  }

  return (
    <LayoutCms>
      <EmailTemplates
        events={events}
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

export default withAuth(EmailTemplatesPage, [Permission.ADMIN]);
