import type { ChangeEvent, KeyboardEvent } from 'react';

type Props = {
  value: string;
  placeholder?: string;
  autoComplete?: 'on' | 'off';
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
  className?: string;
};

const sharedClass = 'col-start-1 row-start-1 py-2 font-sans text-base leading-normal';

const AutoGrowTextarea = ({ value, placeholder, autoComplete = 'on', onChange, onKeyDown, className = '' }: Props) => (
  <div className={`grid max-h-40 overflow-y-auto ${className}`}>
    <textarea
      rows={1}
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      placeholder={placeholder}
      autoComplete={autoComplete}
      className={`${sharedClass} m-0 resize-none overflow-hidden border-0 bg-transparent p-0 text-body outline-none placeholder:text-muted`}
    />
    <span aria-hidden className={`${sharedClass} invisible whitespace-pre-wrap break-words`}>{value} </span>
  </div>
);

export default AutoGrowTextarea;
