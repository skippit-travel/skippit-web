import useI18n from 'i18n/use-i18n';

type Props = {
  label?: string;
  loadMore: () => void;
};

const Pagination = ({ label, loadMore }: Props) => {
  const { t } = useI18n();
  return (
    <div className="mt-10 flex justify-center">
      <button
        type="button"
        onClick={loadMore}
        className="h-11 cursor-pointer rounded-control border border-line bg-white px-6 font-sans text-[15px] font-semibold text-ink hover:bg-tint"
      >
        {label ?? t('Pagination.more')}
      </button>
    </div>
  );
};

export default Pagination;
