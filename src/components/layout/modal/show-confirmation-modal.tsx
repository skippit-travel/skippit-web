import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '@mui/material/styles';
import theme from 'styles/theme';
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
      <ThemeProvider theme={theme}>
        <ConfirmModal
          message={message}
          onConfirm={() => handleClose(true)}
          onCancel={() => handleClose(false)}
        />
      </ThemeProvider>
    );
  });
}

export default showConfirmationModal;
