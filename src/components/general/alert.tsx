import { ReactNode } from 'react';

const Alert = ({ tone, children }: { tone: 'error' | 'success'; children: ReactNode }) => (
  <div
    role={tone === 'error' ? 'alert' : 'status'}
    className={`rounded-control px-4 py-3 text-[15px] ${tone === 'error' ? 'bg-danger-tint text-danger' : 'bg-tint text-ink'}`}
  >
    {children}
  </div>
);

export default Alert;
