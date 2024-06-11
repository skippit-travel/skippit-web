import PropTypes from 'prop-types';
import Typography from 'components/general/typography/Typography';
import styles from 'components/public/book/overview/BookSkipperSection.module.css';

const BookSkipperSection = ({ title, children }) => {
  return (
    <div className={styles.container}>
      <Typography className={styles.title}>{title}</Typography>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
};

BookSkipperSection.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
}

export default BookSkipperSection;
