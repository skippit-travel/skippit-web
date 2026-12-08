import type { ChangeEvent, KeyboardEvent } from 'react';
import styles from 'components/general/inputs/auto-grow-textarea.module.scss';

type Props = {
  value: string;
  placeholder?: string;
  autoComplete?: 'on' | 'off';
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
  className?: string;
};

const AutoGrowTextarea = ({ value, placeholder, autoComplete = 'on', onChange, onKeyDown, className }: Props) => {
  return (
    <div className={`${styles.autogrow} ${className}`}>
      <textarea
        rows={1}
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


export default AutoGrowTextarea;
