import Image from 'next/image';
import PropTypes from 'prop-types';
import ImageShape from 'utils/shapes/general/ImageShape';
import styles from 'components/messaging/MessageImage.module.scss';

const MessageImage = ({ name, photo }) => {
  return (
    <div className={styles.sender}>
      {
        photo && (
          <Image
            width={38}
            height={38}
            src={photo.thumbnail}
            alt={name}
            className={styles.img}
          />
        )
      }
      {
        !photo && (
          <div className={styles.anonymous}>
            {name.slice(0, 1)}
          </div>
        )
      }
    </div>
  );
};

MessageImage.propTypes = {
  name: PropTypes.string.isRequired,
  photo: ImageShape
};

export default MessageImage;
