import Router from 'next/router';
import { createRoot } from 'react-dom/client';
import { I18nProvider, getI18n } from 'i18n/use-i18n';
import ConfirmModal from 'components/layout/modal/confirm-modal';

const RESOLVE_RESPONSE = { ok: true, status: 'confirmed' } as const;
const REJECT_RESPONSE = { ok: false, status: 'rejected' } as const;

type ConfirmationResponse = { ok: boolean; status: 'confirmed' | 'rejected' };

function showConfirmationModal({ message }: { message: string }) {
  return new Promise<ConfirmationResponse>((resolve, reject) => {
    const container = document.createElement('div');
    const root = createRoot(document.body.appendChild(container));

    const handleClose = (confirmed: boolean) => {
      root.unmount();
      document.body.removeChild(container);
      confirmed ? resolve(RESOLVE_RESPONSE) : reject(REJECT_RESPONSE);
    };

    root.render(
      <I18nProvider value={getI18n(Router.locale)}>
        <ConfirmModal
          message={message}
          onConfirm={() => handleClose(true)}
          onCancel={() => handleClose(false)}
        />
      </I18nProvider>
    );
  });
}

export default showConfirmationModal;
