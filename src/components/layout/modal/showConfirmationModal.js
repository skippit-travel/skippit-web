import theme from 'styles/theme';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from 'styled-components';
import ConfirmModal from 'components/layout/modal/ConfirmModal';

const RESOLVE_RESPONSE = { ok: true, status: 'confirmed' };
const REJECT_RESPONSE = { ok: false, status: 'rejected' };

function showConfirmationModal(options = {}) {
  return new Promise((resolve, reject) => {
    const container = document.createElement('div');
    const root = createRoot(document.body.appendChild(container));

    const handleClose = (confirmed) => {
      root.unmount();
      document.body.removeChild(container);
      confirmed ? resolve(RESOLVE_RESPONSE) : reject(REJECT_RESPONSE);
    };

    root.render(
      <ThemeProvider theme={theme}>
        <ConfirmModal
          message={options.message}
          confirmLabel={options.confirmLabel}
          cancelLabel={options.cancelLabel}
          onConfirm={() => handleClose(true)}
          onCancel={() => handleClose(false)}
        />
      </ThemeProvider>
    );
  });
}

export default showConfirmationModal;
