import useI18n from 'i18n/use-i18n';
import useOnScreen from 'hooks/general/use-on-screen';
import ConversationDef from 'utils/shapes/messaging/conversation-def';
import ConversationTeaser from 'components/messaging/conversation-teaser';

type Props = {
  selected?: number;
  conversations: ConversationDef[];
  isEmpty: boolean;
  loadConversations?: () => void;
};

const ConversationsHistory = ({ selected, conversations, isEmpty, loadConversations }: Props) => {
  const { t } = useI18n();
  const sentinelRef = useOnScreen(loadConversations);
  return (
    <div className="flex flex-col">
      {isEmpty && <p className="m-0 px-4 py-10 text-center text-[15px] text-muted sm:px-6">{t('ConversationsHistory.empty')}</p>}
      <ul className="m-0 flex list-none flex-col divide-y divide-line">
        {conversations.map((conversation, index) => (
          <ConversationTeaser
            key={conversation.id}
            id={conversation.id}
            participant={conversation.participant}
            lastMessage={conversation.lastMessage}
            booking={conversation.booking}
            isUnread={conversation.isUnread}
            isSelected={conversation.id === selected}
            sentinel={index === conversations.length - 1 ? sentinelRef : undefined}
          />
        ))}
      </ul>
    </div>
  );
};

export default ConversationsHistory;
