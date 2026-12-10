import { useState, type ReactNode, type Ref } from 'react';
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react';
import {
  SnackbarContent,
  SnackbarProvider,
  useSnackbar,
  type CustomContentProps,
  type SnackbarOrigin,
} from 'notistack';
import useI18n from 'i18n/use-i18n';
import { iconButtonClass } from 'components/general/button/button-class';

const DefaultPosition: SnackbarOrigin = {
  vertical: 'top',
  horizontal: 'right',
};

const Toast = ({ id, message, variant, ref }: CustomContentProps & { ref?: Ref<HTMLDivElement> }) => {
  const { t } = useI18n();
  const { closeSnackbar } = useSnackbar();
  const icon =
    variant === 'error' ? (
      <CircleAlert size={20} className="shrink-0 text-danger" aria-hidden="true" />
    ) : variant === 'success' ? (
      <CircleCheck size={20} className="shrink-0 text-ink" aria-hidden="true" />
    ) : (
      <Info size={20} className="shrink-0 text-ink" aria-hidden="true" />
    );
  return (
    <SnackbarContent
      ref={ref}
      data-toast
      role={variant === 'error' ? 'alert' : 'status'}
      className="flex w-full items-center gap-3 rounded-panel bg-white py-2 pr-2 pl-4 font-sans text-[15px] text-body shadow-raised sm:w-96"
    >
      {icon}
      <span className="flex-1 py-1.5">{message}</span>
      <button
        type="button"
        aria-label={t('modal.close')}
        onClick={() => closeSnackbar(id)}
        className={`${iconButtonClass} text-muted hover:bg-tint hover:text-ink`}
      >
        <X size={18} aria-hidden="true" />
      </button>
    </SnackbarContent>
  );
};

type Props = { position?: SnackbarOrigin; maxSnack?: number; autoHideDuration?: number; children: ReactNode };

const NotificationProvider = ({
  position = DefaultPosition,
  maxSnack = 3,
  autoHideDuration = 5000,
  children,
}: Props) => {
  const [toastRoot, setToastRoot] = useState<HTMLDivElement | null>(null);
  return (
    <>
      {/* An open Radix dialog marks the rest of the page aria-hidden but spares [aria-live] elements, so toasts stay readable. "off": each toast is its own live region. */}
      <div ref={setToastRoot} aria-live="off" />
      <SnackbarProvider
        domRoot={toastRoot ?? undefined}
        maxSnack={maxSnack}
        anchorOrigin={position}
        autoHideDuration={autoHideDuration}
        Components={{ default: Toast, success: Toast, error: Toast, warning: Toast, info: Toast }}
        classes={{
          containerAnchorOriginTopLeft: 'top-22!',
          containerAnchorOriginTopCenter: 'top-22!',
          containerAnchorOriginTopRight: 'top-22!',
        }}
      >
        {children}
      </SnackbarProvider>
    </>
  );
};

function useNotification() {
  const { t } = useI18n();
  const { enqueueSnackbar } = useSnackbar();
  return {
    enqueueNotification: enqueueSnackbar,
    notifyError: (key: string) => enqueueSnackbar(t(key), { variant: 'error' }),
  };
}

function keepOpenOnToast(event: Event) {
  if (event.target instanceof Element && event.target.closest('[data-toast]')) event.preventDefault();
}

export { NotificationProvider, useNotification, keepOpenOnToast };
