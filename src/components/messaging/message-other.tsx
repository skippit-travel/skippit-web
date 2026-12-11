import useI18n from 'i18n/use-i18n';
import MessageDef from 'utils/shapes/messaging/message-def';
import Avatar from 'components/general/avatar';

const MessageOther = ({ message }: { message: MessageDef }) => {
  const { formatDate } = useI18n();
  return (
    <div className="flex items-end gap-2 pr-10 sm:pr-20">
      <Avatar name={message.sender.name} photo={message.sender.photo} className="size-8 text-sm" />
      <div className="flex min-w-0 flex-col items-start gap-1">
        <span className="text-xs text-muted">{formatDate(new Date(message.insertedAt), 'PPp')}</span>
        <p className="m-0 max-w-full rounded-2xl rounded-bl-md bg-tint px-4 py-2.5 text-[15px] leading-normal break-words whitespace-pre-line text-body">{message.content}</p>
      </div>
    </div>
  );
};

export default MessageOther;
