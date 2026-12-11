import { ReactNode } from 'react';
import { RefreshCw, Trash2 } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import useNausysSync, { type SyncType } from 'hooks/cms/use-nausys-sync';
import LayoutCms from 'components/layout/cms/layout-cms';
import useNausysDeleteAvailabilities from 'hooks/cms/use-nausys-delete-availabilities';
import showConfirmationModal from 'components/layout/modal/show-confirmation-modal';
import { primaryButtonClass, secondaryButtonClass } from 'components/general/button/button-class';

const SyncCard = ({ title, lastSync, children }: { title: string; lastSync: string | null; children: ReactNode }) => {
  const { t } = useI18n();
  return (
    <section className="flex flex-col gap-5 rounded-panel border border-line p-6">
      <div>
        <h2 className="m-0 text-lg font-semibold text-ink">{title}</h2>
        {lastSync && <p className="m-0 mt-1 text-[15px] text-muted">{t('admin.dashboard.lastSync', { date: lastSync })}</p>}
      </div>
      <div className="flex flex-wrap gap-3">{children}</div>
    </section>
  );
};

const CmsDashboard = () => {
  const { t } = useI18n();
  const deleteAvailabilities = useNausysDeleteAvailabilities();
  const { lastSync, syncing, doSync } = useNausysSync();
  const onDeleteAvailabilities = () => showConfirmationModal({ message: t('admin.dashboard.deleteAvailabilities.confirm') })
    .then(deleteAvailabilities, () => {});

  const syncButton = (type: SyncType) => (
    <button type="button" onClick={() => doSync(type)} disabled={!!syncing} className={primaryButtonClass}>
      <RefreshCw className={`size-4 ${syncing === type ? 'animate-spin' : ''}`} aria-hidden />
      {t('admin.dashboard.sync')}
    </button>
  );

  return (
    <LayoutCms title={t('admin.nav.dashboard')}>
      <div className="grid gap-4 md:grid-cols-2">
        <SyncCard title={t('admin.dashboard.commons')} lastSync={lastSync('commons')}>
          {syncButton('commons')}
        </SyncCard>
        <SyncCard title={t('admin.dashboard.yachts')} lastSync={lastSync('yachts')}>
          {syncButton('yachts')}
          <button type="button" onClick={onDeleteAvailabilities} className={`${secondaryButtonClass} text-danger hover:bg-danger-tint`}>
            <Trash2 className="size-4" aria-hidden />
            {t('admin.dashboard.deleteAvailabilities')}
          </button>
        </SyncCard>
        <SyncCard title={t('admin.dashboard.reservations')} lastSync={lastSync('reservations')}>
          {syncButton('reservations')}
        </SyncCard>
      </div>
    </LayoutCms>
  );
};

export default withAuth(CmsDashboard, [Permission.ADMIN]);
