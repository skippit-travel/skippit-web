import { LoaderCircle } from 'lucide-react';
import { useIsLoading } from 'components/general/loading/loading-store';

const Loading = () => {
  if (!useIsLoading()) return null;
  return (
    <div className="fixed inset-0 z-[9999] flex animate-appear items-center justify-center bg-white/80 opacity-0">
      <LoaderCircle size={40} className="animate-spin text-primary" aria-hidden="true" />
    </div>
  );
};

export default Loading;
