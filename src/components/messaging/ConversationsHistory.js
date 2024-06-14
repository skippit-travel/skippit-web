import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import useOnScreen from 'hooks/general/useOnScreen';
import Typography from 'components/general/typography/Typography';
import ConversationShape from 'utils/shapes/messaging/ConversationShape';
import ConversationTeaser from 'components/messaging/ConversationTeaser';
import styles from 'components/messaging/ConversationsHistory.module.css';

const ConversationsHistory = ({ selected, conversations, loadConversations }) => {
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

ConversationsHistory.propTypes = {
  selected: PropTypes.number,
  conversations: PropTypes.arrayOf(ConversationShape).isRequired,
  loadConversations: PropTypes.func.isRequired,
};

export default ConversationsHistory;