import { ReactNode } from 'react';
import useI18n from 'i18n/use-i18n';

type Props = {
  label: string;
  value?: ReactNode;
  editing?: boolean;
  onEdit?: () => void;
  children?: ReactNode;
};

const SettingsRow = ({ label, value, editing = false, onEdit, children }: Props) => {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h2 className="m-0 text-base font-semibold text-ink">{label}</h2>
          {!editing && <div className="mt-1 text-[15px] break-words text-muted">{value}</div>}
        </div>
        {!editing && onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="cursor-pointer border-0 bg-transparent p-0 font-sans text-[15px] font-semibold text-primary hover:underline"
          >
            {t('settings.edit')}
          </button>
        )}
      </div>
      {editing && children}
    </div>
  );
};

export const SettingsActions = ({ error }: { error?: string }) => {
  const { t } = useI18n();
  return (
    <div className="flex flex-wrap items-center justify-end gap-3">
      {error && <span role="alert" className="mr-auto text-sm text-danger">{error}</span>}
      <button type="reset" className="h-11 cursor-pointer rounded-control border border-line bg-white px-5 font-sans text-[15px] font-semibold text-ink hover:bg-tint">
        {t('settings.cancel')}
      </button>
      <button type="submit" className="h-11 cursor-pointer rounded-control border-0 bg-primary px-5 font-sans text-[15px] font-semibold text-white hover:bg-primary-hover">
        {t('settings.save')}
      </button>
    </div>
  );
};

export default SettingsRow;
