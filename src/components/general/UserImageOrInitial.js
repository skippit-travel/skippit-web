import Image from 'next/image';
import PropTypes from 'prop-types';
import ImageShape from 'utils/shapes/general/ImageShape';
import styles from 'components/general/UserImageOrInitial.module.css';

const UserImageOrInitial = ({ width = 54, height = 54, name, photo }) => (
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
        <div className={styles.anonymous}>
          {name.slice(0, 1)}
        </div>
      )
    }
  </div>
);

UserImageOrInitial.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
  name: PropTypes.string.isRequired,
  photo: ImageShape
};

export default UserImageOrInitial;
