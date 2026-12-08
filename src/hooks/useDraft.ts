import { SetStateAction, useState } from 'react';

export default function useDraft<T>(source: T) {
  const [draft, setDraft] = useState<T | null>(null);
  const setValue = (update: SetStateAction<T>) =>
    setDraft(current => (typeof update === 'function' ? (update as (previous: T) => T)(current ?? source) : update));
  return [draft ?? source, setValue, () => setDraft(null)] as const;
}
