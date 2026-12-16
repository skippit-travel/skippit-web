import useI18n from 'i18n/use-i18n';
import MessageDef from 'utils/shapes/messaging/message-def';

type Props = { message: MessageDef; isLast?: boolean };

const MessageMe = ({ message, isLast = false }: Props) => {
  const { t, formatDate } = useI18n();
  return (
    <div className="flex flex-col items-end gap-1 pl-10 sm:pl-20">
      <span className="text-xs text-muted">{formatDate(new Date(message.insertedAt), 'PPp')}</span>
      <p className="m-0 max-w-full rounded-2xl rounded-br-md bg-tint px-4 py-3 text-base leading-normal break-words whitespace-pre-line text-ink">{message.content}</p>
      {isLast && <span className="text-xs text-muted">{t(message.status)}</span>}
    </div>
  );
};

export default MessageMe;
