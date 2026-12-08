import PropTypes from 'prop-types';
import styles from 'components/general/inputs/AutoGrowTextarea.module.scss';

const AutoGrowTextarea = ({ value, placeholder, autoComplete = 'on', onChange, onKeyDown, className }) => {
  return (
    <div className={`${styles.autogrow} ${className}`}>
      <textarea
        rows="1"
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={styles.textarea}
      />
      <span className={styles.span}>
        {value}{' '}
      </span>
    </div>
  );
};

AutoGrowTextarea.propTypes = {
  value: PropTypes.string.isRequired,
  placeholder: PropTypes.string,
  autoComplete: PropTypes.oneOf(['on', 'off']),
  onChange: PropTypes.func.isRequired,
  onKeyDown: PropTypes.func,
  className: PropTypes.string,
};

export default AutoGrowTextarea;
