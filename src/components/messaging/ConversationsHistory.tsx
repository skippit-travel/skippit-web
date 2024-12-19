import useI18n from 'i18n/useI18n';
import useOnScreen from 'hooks/general/useOnScreen';
import Typography from 'components/general/typography/Typography';
import ConversationDef from 'utils/shapes/messaging/ConversationDef';
import ConversationTeaser from 'components/messaging/ConversationTeaser';
import styles from 'components/messaging/ConversationsHistory.module.css';

type Props = {
  selected: number,
  conversations: ConversationDef[],
  loadConversations: () => void,
};

const ConversationsHistory = ({ selected, conversations, loadConversations }: Props) => {
  const { t } = useI18n();
  const sentinelRef = useOnScreen(loadConversations);
  return (
    <div className={styles.container}>
      <Typography variant="h3" className={styles.title}>
        {t('ConversationsHistory.title')}
      </Typography>
      {conversations.map((conversation, index) => (
        <ConversationTeaser
          key={conversation.id}
          id={conversation.id}
          participant={conversation.participant}
          lastMessage={conversation.lastMessage}
          booking={conversation.booking}
          isSelected={conversation.id === selected}
          sentinel={index === conversations.length - 1 ? sentinelRef : undefined}
        />
      ))}
    </div>
  );
};

export default ConversationsHistory;
