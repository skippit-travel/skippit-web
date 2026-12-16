import Link from 'next/link';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, SendHorizontal, X } from 'lucide-react';
import { useRef, useState, KeyboardEvent, FormEvent, ReactNode, UIEvent } from 'react';
import useI18n from 'i18n/use-i18n';
import { useIdToken } from 'auth/auth-store';
import useChat from 'hooks/messaging/use-chat';
import useOnScreen from 'hooks/general/use-on-screen';
import UserDef from 'utils/shapes/commons/user-def';
import Avatar from 'components/general/avatar';
import MessageMe from 'components/messaging/message-me';
import MessageOther from 'components/messaging/message-other';
import ScrollToBottom from 'components/messaging/scroll-to-bottom';
import AutoGrowTextarea from 'components/general/inputs/auto-grow-textarea';
import { keepOpenOnToast } from 'components/general/notification';

type Props = {
  participant: UserDef;
  conversationId: number;
  productName?: string;
  details?: ReactNode;
};

const BOTTOM_THRESHOLD = 16;

const ChatBox = ({ conversationId, participant, productName, details }: Props) => {
  const { t } = useI18n();
  const { id: me } = useIdToken();
  const [message, setMessage] = useState('');
  const { messages, hasMore, cursor, hasNew, connection, loadOlder, send, setFollowing } = useChat(conversationId);
  const disableSend = message.trim() === '' || connection !== 'connected';
  const chatRef = useRef<HTMLDivElement>(null);
  const [atBottom, setAtBottom] = useState(true);
  const topRef = useOnScreen(hasMore ? () => loadOlder(cursor) : undefined);

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const isAtBottom = event.currentTarget.scrollTop > -BOTTOM_THRESHOLD;
    setAtBottom(isAtBottom);
    setFollowing(isAtBottom);
  }

  function scrollToBottom() {
    chatRef.current?.scrollTo({ top: 0 });
  }

  function sendMessage() {
    if (me === undefined || disableSend || !send(message, me)) return;
    setMessage('');
    scrollToBottom();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="flex items-center gap-3 border-b border-line px-4 py-3 sm:px-6">
        <Link href={{ query: {} }} aria-label={t('ChatBox.back')} className="-ml-2 flex size-10 items-center justify-center rounded-control text-ink hover:bg-tint lg:hidden">
          <ChevronLeft className="size-5" aria-hidden />
        </Link>
        <Avatar name={participant.name} photo={participant.photo} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-display text-lg font-bold tracking-tight text-ink">{participant.name}</h2>
          {productName && productName !== participant.name && <p className="truncate text-sm text-muted">{productName}</p>}
        </div>
        {details && (
          <Dialog.Root>
            <Dialog.Trigger className="flex h-10 cursor-pointer items-center gap-1 rounded-control px-2 text-sm font-bold text-ink hover:bg-tint min-[1440px]:hidden">
              {t('ChatBox.details')}
              <ChevronRight className="size-4" aria-hidden />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[1300] bg-ink/40" />
              <Dialog.Content
                aria-describedby={undefined}
                onInteractOutside={keepOpenOnToast}
                className="fixed inset-y-0 right-0 z-[1300] w-full max-w-sm overflow-y-auto bg-white p-6 font-sans text-body shadow-raised"
              >
                <Dialog.Title className="sr-only">{t('ChatBox.details')}</Dialog.Title>
                <Dialog.Close
                  aria-label={t('ChatBox.close')}
                  className="absolute top-4 right-4 flex size-10 cursor-pointer items-center justify-center rounded-control border-0 bg-transparent text-muted hover:bg-ink/5 hover:text-ink"
                >
                  <X className="size-5" aria-hidden />
                </Dialog.Close>
                {details}
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        )}
      </header>
      <div ref={chatRef} onScroll={handleScroll} className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto px-4 py-6 sm:px-6">
        <div className="flex min-h-full shrink-0 flex-col gap-4">
          <div ref={topRef} />
          {messages.map((item, index) =>
            me === item.sender.id ? (
              <MessageMe key={item.id ?? item.uuid} message={item} isLast={messages.length === index + 1} />
            ) : (
              <MessageOther key={item.id ?? item.uuid} message={item} />
            )
          )}
        </div>
      </div>
      <ScrollToBottom show={!atBottom} isNew={hasNew} scrollToBottom={scrollToBottom} />
      <form onSubmit={handleSubmit} className="px-4 pb-4 sm:px-6 sm:pb-6">
        <p role="status" className="m-0 text-sm text-danger">
          {connection === 'disconnected' && <span className="block pb-2">{t('ChatBox.offline')}</span>}
        </p>
        <div className="flex items-end gap-2 rounded-panel border border-line bg-white py-1.5 pr-1.5 pl-4 focus-within:border-focus focus-within:ring-3 focus-within:ring-focus/20">
          <AutoGrowTextarea
            value={message}
            autoComplete="off"
            onKeyDown={handleKeyDown}
            onChange={e => setMessage(e.target.value)}
            placeholder={t('ChatBox.input.placeholder')}
            className="min-w-0 flex-1 self-center"
          />
          <button
            type="submit"
            aria-label={t('ChatBox.send')}
            disabled={disableSend}
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-primary text-white hover:bg-primary-hover disabled:cursor-default disabled:bg-white disabled:text-primary/70"
          >
            <SendHorizontal className="size-5" aria-hidden />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatBox;
