import { Upload } from 'lucide-react';
import { secondaryButtonClass } from 'components/general/button/button-class';

type Props = { label: string; accept: string; name: string; disabled?: boolean; onFile: (file: File) => void };

const FileButton = ({ label, accept, name, disabled, onFile }: Props) => (
  <label className={`${secondaryButtonClass} ${disabled ? 'pointer-events-none opacity-50' : ''}`}>
    <Upload className="size-4" aria-hidden />
    {label}
    <input
      type="file"
      name={name}
      accept={accept}
      disabled={disabled}
      className="sr-only"
      onChange={event => {
        const file = event.target.files?.[0];
        event.target.value = '';
        if (file) onFile(file);
      }}
    />
  </label>
);

export default FileButton;
