import { useRef } from 'react';
import useI18n from 'i18n/useI18n';
import useOnScreen from 'hooks/general/useOnScreen';
import useIsScrolled from 'hooks/general/useIsScrolled';
import Typography from 'components/general/typography/Typography';
import ConversationDef from 'utils/shapes/messaging/ConversationDef';
import ConversationTeaser from 'components/messaging/ConversationTeaser';
import styles from 'components/messaging/ConversationsHistory.module.scss';

type Props = {
  selected: number;
  conversations: ConversationDef[];
  loadConversations: () => void;
};

const ConversationsHistory = ({ selected, conversations, loadConversations }: Props) => {
  const { t } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);
  const scrolled = useIsScrolled(containerRef);
  const sentinelRef = useOnScreen(loadConversations);
  return (
    <div ref={containerRef} className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Typography variant="h3" className={styles.title}>
            {t('ConversationsHistory.title')}
          </Typography>
        </div>
        <div className={`${styles.border} ${scrolled && styles.scrolled}`} />
      </header>
      <div className={styles.messages}>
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
    </div>
  );
};

export default ConversationsHistory;
