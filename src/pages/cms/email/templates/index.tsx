import { useState, useEffect } from 'react';
import { Permission, withAuth } from 'auth';
import { Backend, ajaxService } from 'actions';
import LayoutCms from 'components/layout/cms/LayoutCms';
import EmailTemplates from 'components/cms/email/EmailTemplates';
import { EmailTemplateDef } from 'utils/shapes/cms/email-shapes';

const EmailTemplatesPage = () => {
  const [events, setEvents] = useState<string[]>([]);
  const [templates, setTemplates] = useState<EmailTemplateDef[]>([]);

  useEffect(() => {
    ajaxService.get(Backend.CMS_EMAIL_EVENTS, { filter: 'nonset' })
      .then(res => setEvents(res.data));

    ajaxService.get(Backend.CMS_EMAIL_TEMPLATES)
      .then(res => setTemplates(res.data));
  }, []);

  function onDelete(id: number) {
    ajaxService.delete(Backend.CMS_EMAIL_TEMPLATES, id)
      .then(() => setTemplates(state => state.filter(temp => temp.id !== id)));
  }

  return (
    <LayoutCms>
      <EmailTemplates
        events={events}
        templates={templates}
        onDelete={onDelete}
      />
    </LayoutCms>
  );
};

export default withAuth(EmailTemplatesPage, [Permission.ADMIN]);
