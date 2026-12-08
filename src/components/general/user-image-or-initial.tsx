import Image from 'next/image';
import type { ImageUrls } from 'utils/shapes/general/image-shape';
import styles from 'components/general/user-image-or-initial.module.scss';

type Props = { name: string; photo?: ImageUrls; size?: 'small' | 'medium' | 'large' };

const UserImageOrInitial = ({ name, photo, size = 'small' }: Props) => {
  let width = 38;
  let height = 38;
  let sizeClass = styles.small;
  if (size === 'medium') {
    width = 48;
    height = 48;
    sizeClass = styles.medium;
  }
  else if (size === 'large') {
    width = 54;
    height = 54;
    sizeClass = styles.large;
  }
  return (
    <div className={styles.photo}>
      {
        photo && (
          <Image
            width={width}
            height={height}
            src={photo.thumbnail}
            alt={name}
            className={styles.img}
          />
        )
      }
      {
        !photo && (
          <span className={`${styles.anonymous} ${sizeClass}`}>
            {name.slice(0, 1)}
          </span>
        )
      }
    </div>
  );
};


export default UserImageOrInitial;
