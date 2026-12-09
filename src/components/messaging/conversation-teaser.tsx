import { Ref } from 'react';
import Link from 'next/link';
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
  isSelected?: boolean;
  sentinel?: Ref<HTMLLIElement>;
};

const ConversationTeaser = ({ id, participant, lastMessage, booking, isSelected = false, sentinel }: Props) => (
  <li ref={sentinel}>
    <Link
      href={{ query: { id } }}
      aria-current={isSelected ? 'page' : undefined}
      className={`flex gap-3 rounded-control p-3 text-body no-underline ${isSelected ? 'bg-tint' : 'hover:bg-tint/60'}`}
    >
      <Avatar name={participant.name} photo={participant.photo} className="size-11 text-base" />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-baseline justify-between gap-2">
          <span className="truncate font-semibold text-ink">{participant.name}</span>
          <span className="shrink-0 text-xs text-muted">{lastMessage?.timestamp}</span>
        </span>
        <span className="truncate text-sm text-body">{lastMessage?.content}</span>
        <span className="mt-0.5 text-xs text-muted">{formatBookDates(booking.from, booking.to)}</span>
      </span>
    </Link>
  </li>
);

export default ConversationTeaser;
