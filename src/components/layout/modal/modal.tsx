import { ReactNode } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import useI18n from 'i18n/use-i18n';

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  dismissible?: boolean;
  children: ReactNode;
};

const Modal = ({ open, onClose, title, description, dismissible = true, children }: Props) => {
  const { t } = useI18n();
  const preventDismiss = (event: Event) => {
    if (!dismissible) event.preventDefault();
  };
  const preventDismissOutsideOrFromToast = (event: Event) => {
    if (!dismissible || (event.target instanceof Element && event.target.closest('[data-toast]'))) event.preventDefault();
  };
  return (
    <Dialog.Root open={open} onOpenChange={next => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[1300] bg-ink/40" />
        <Dialog.Content
          onInteractOutside={preventDismissOutsideOrFromToast}
          onEscapeKeyDown={preventDismiss}
          {...(!description && { 'aria-describedby': undefined })}
          className="fixed top-1/2 left-1/2 z-[1300] flex max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col gap-5 overflow-y-auto rounded-panel bg-white p-6 font-sans text-body shadow-raised sm:p-8"
        >
          <div>
            <Dialog.Title className="m-0 pr-10 font-display text-2xl font-semibold tracking-tight text-ink">{title}</Dialog.Title>
            {description && <Dialog.Description className="m-0 mt-2 text-base text-muted">{description}</Dialog.Description>}
          </div>
          {children}
          {dismissible && (
            <Dialog.Close
              aria-label={t('modal.close')}
              className="absolute top-4 right-4 flex size-10 cursor-pointer items-center justify-center rounded-control border-0 bg-transparent text-muted hover:bg-ink/5 hover:text-ink"
            >
              <X size={20} aria-hidden="true" />
            </Dialog.Close>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export const ModalActions = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">{children}</div>
);

export default Modal;
