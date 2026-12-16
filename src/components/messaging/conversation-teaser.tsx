import { Ref } from 'react';
import Link from 'next/link';
import useI18n from 'i18n/use-i18n';
import { formatBookDates } from 'utils/date';
import BookingDef from 'utils/shapes/booking-def';
import UserDef from 'utils/shapes/commons/user-def';
import MessageDef from 'utils/shapes/messaging/message-def';
import Avatar from 'components/general/avatar';

type Props = {
  id: number;
  participant: UserDef;
  lastMessage?: MessageDef;
  booking: BookingDef;
  isUnread: boolean;
  isSelected?: boolean;
  sentinel?: Ref<HTMLLIElement>;
};

const ConversationTeaser = ({ id, participant, lastMessage, booking, isUnread, isSelected = false, sentinel }: Props) => {
  const { t, formatDate } = useI18n();
  return (
    <li ref={sentinel}>
      <Link
        href={{ query: { id } }}
        aria-current={isSelected ? 'page' : undefined}
        className={`flex items-center gap-3 px-4 py-5 text-body no-underline ${isSelected ? 'bg-tint' : 'hover:bg-tint/60'}`}
      >
        <Avatar name={participant.name} photo={participant.photo} className="size-11 text-base" />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="flex items-baseline justify-between gap-2">
            <span className="truncate font-bold text-ink">{participant.name}</span>
            <span className="shrink-0 text-xs text-muted">{lastMessage?.timestamp}</span>
          </span>
          <span className="flex items-center gap-2 text-[15px]">
            <span className={`flex-1 truncate ${isUnread ? 'font-semibold text-ink' : 'text-body'}`}>{lastMessage?.content}</span>
            {isUnread && (
              <span className="size-2.5 shrink-0 rounded-full bg-primary">
                <span className="sr-only">{t('ConversationTeaser.unread')}</span>
              </span>
            )}
          </span>
          <span className="mt-0.5 text-xs text-muted">{formatBookDates(booking.from, booking.to, formatDate)}</span>
        </span>
      </Link>
    </li>
  );
};

export default ConversationTeaser;
