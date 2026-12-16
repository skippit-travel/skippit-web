import { ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';
import Pagination from 'components/general/search/pagination';
import useI18n from 'i18n/use-i18n';

type Props = {
  hasMore: boolean;
  loadMore: () => void;
  error?: Error;
  retry: () => void;
  children: ReactNode;
  portrait?: boolean;
};

const gridClass = 'grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3';

const ResultsGrid = ({ hasMore, loadMore, error, retry, children, portrait }: Props) => {
  const { t } = useI18n();
  return (
    <div>
      {children && <section className={gridClass}>{children}</section>}
      {error ? (
        <div role="alert" className="mt-5 flex flex-col items-center gap-4 rounded-panel bg-tint px-6 py-12 text-center">
          <p className="text-lg text-ink">{t('public.search.failed')}</p>
          <button
            type="button"
            className="flex cursor-pointer items-center gap-2 font-semibold text-primary hover:underline"
            onClick={retry}
          >
            <RefreshCw size={16} aria-hidden />
            {t('public.search.retry')}
          </button>
        </div>
      ) : !children ? (
        <section className={gridClass} role="status">
          <span className="sr-only">{t('public.search.loading')}</span>
          {[0, 1, 2].map(index => (
            <div key={index} className="motion-safe:animate-pulse">
              <div className={`rounded-panel bg-tint ${portrait ? 'aspect-[1.08]' : 'aspect-[1.6]'}`} />
              <div className="mt-4 h-5 w-2/3 rounded-control bg-tint" />
              <div className="mt-2 h-4 w-1/2 rounded-control bg-tint" />
            </div>
          ))}
        </section>
      ) : (
        hasMore && <Pagination loadMore={loadMore} />
      )}
    </div>
  );
};

export default ResultsGrid;
