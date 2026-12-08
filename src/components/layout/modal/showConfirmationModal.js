import { createRoot } from 'react-dom/client';
import ConfirmModal from 'components/layout/modal/ConfirmModal';

const RESOLVE_RESPONSE = { ok: true, status: 'confirmed' };
const REJECT_RESPONSE = { ok: false, status: 'rejected' };

function showConfirmationModal({ message }) {
  return new Promise((resolve, reject) => {
    const container = document.createElement('div');
    const root = createRoot(document.body.appendChild(container));

    const handleClose = confirmed => {
      root.unmount();
      document.body.removeChild(container);
      confirmed ? resolve(RESOLVE_RESPONSE) : reject(REJECT_RESPONSE);
    };

    root.render(
      <ConfirmModal
        message={message}
        onConfirm={() => handleClose(true)}
        onCancel={() => handleClose(false)}
      />
    );
  });
}

export default showConfirmationModal;
