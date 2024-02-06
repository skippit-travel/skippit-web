import theme from 'styles/theme';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from 'styled-components';
import ConfirmModal from 'components/layout/modal/ConfirmModal';

function showConfirmationModal(options = {}) {
  return new Promise((resolve, reject) => {
    const container = document.createElement('div');
    const root = createRoot(document.body.appendChild(container));

    const handleClose = (confirmed) => {
      root.unmount();
      document.body.removeChild(container);
      confirmed ? resolve() : reject();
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
