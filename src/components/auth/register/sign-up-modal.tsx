import Link from 'next/link';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronRight, Luggage, Sailboat, X } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import ROUTES from 'utils/vars/routes';

type Props = {
  visible: boolean;
  handleClose: () => void;
};

const SignUpModal = ({ visible, handleClose }: Props) => {
  const { t } = useI18n();
  const choices = [
    { href: ROUTES.AUTH_REGISTER.user, icon: Luggage, title: t('SignUpModal.user'), text: t('SignUpModal.user.text') },
    { href: ROUTES.AUTH_REGISTER.skipper, icon: Sailboat, title: t('SignUpModal.skipper'), text: t('SignUpModal.skipper.text') },
  ];

  return (
    <Dialog.Root open={visible} onOpenChange={open => !open && handleClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[1300] bg-ink/40" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-[1300] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-panel bg-white p-6 font-sans text-body shadow-raised sm:p-8">
          <Dialog.Title className="m-0 pr-10 font-display text-3xl font-semibold tracking-tight text-ink">
            {t('SignUpModal.title')}
          </Dialog.Title>
          <Dialog.Description className="m-0 mt-2 text-base text-muted">{t('SignUpModal.description')}</Dialog.Description>
          <ul className="m-0 mt-6 flex list-none flex-col gap-3 p-0">
            {choices.map(({ href, icon: Icon, title, text }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={handleClose}
                  className="flex items-center gap-4 rounded-panel border border-line p-4 text-body no-underline hover:border-primary hover:bg-tint"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-control bg-tint text-primary">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-ink">{title}</span>
                    <span className="block text-sm text-muted">{text}</span>
                  </span>
                  <ChevronRight size={20} aria-hidden="true" className="text-muted" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-6 text-sm text-muted">
            {t('auth.login.prompt')}{' '}
            <Link href={ROUTES.AUTH_LOGIN} onClick={handleClose} className="font-semibold text-primary no-underline hover:underline">
              {t('auth.login.login')}
            </Link>
          </p>
          <Dialog.Close
            aria-label={t('SignUpModal.close')}
            className="absolute top-4 right-4 flex size-10 cursor-pointer items-center justify-center rounded-control border-0 bg-transparent text-muted hover:bg-ink/5 hover:text-ink"
          >
            <X size={20} aria-hidden="true" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default SignUpModal;
