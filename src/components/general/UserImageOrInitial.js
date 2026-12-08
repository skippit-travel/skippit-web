import Image from 'next/image';
import PropTypes from 'prop-types';
import ImageShape from 'utils/shapes/general/ImageShape';
import styles from 'components/general/UserImageOrInitial.module.scss';

const UserImageOrInitial = ({ name, photo, size = 'small' }) => {
  let width = '38';
  let height = '38';
  let sizeClass = styles.small;
  if (size === 'medium') {
    width = '48';
    height = '48';
    sizeClass = styles.medium;
  }
  else if (size === 'large') {
    width = '54';
    height = '54';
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
}

UserImageOrInitial.propTypes = {
  name: PropTypes.string.isRequired,
  photo: ImageShape,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
};

export default UserImageOrInitial;
