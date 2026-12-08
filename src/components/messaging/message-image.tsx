import Image from 'next/image';
import type { ImageUrls } from 'utils/shapes/general/image-shape';
import styles from 'components/messaging/message-image.module.scss';

type Props = { name?: string; photo?: ImageUrls };

const MessageImage = ({ name, photo }: Props) => {
  return (
    <div className={styles.sender}>
      {
        photo && (
          <Image
            width={38}
            height={38}
            src={photo.thumbnail}
            alt={name ?? ''}
            className={styles.img}
          />
        )
      }
      {
        !photo && (
          <div className={styles.anonymous}>
            {name?.slice(0, 1)}
          </div>
        )
      }
    </div>
  );
};


export default MessageImage;
