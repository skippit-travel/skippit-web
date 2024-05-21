import PropTypes from 'prop-types';
import routes from 'utils/vars/routes';
import Link from 'components/general/link/Link';
import ConversationShape from 'utils/shapes/messaging/ConversationShape';
import styles from 'components/messaging/ConversationsHistory.module.css';

const ConversationsHistory = ({ conversations, isBusiness = false }) => {
  return (
    <div className={styles.container}>
      {conversations.map((conversation) => (
        <div key={conversation.id}>
          <Link href={`${isBusiness ? routes.BUSINESS_MESSAGES : routes.MESSAGES}/${conversation.id}`}>
            <h3>{ isBusiness ? conversation.participant1.name : conversation.participant2.name }</h3>
            {/*<p>{conversation.lastMessage}</p>*/}
          </Link>
        </div>
      ))}
    </div>
  );
};

ConversationsHistory.propTypes = {
  conversations: PropTypes.arrayOf(ConversationShape).isRequired,
  isBusiness: PropTypes.bool,
};

export default ConversationsHistory;