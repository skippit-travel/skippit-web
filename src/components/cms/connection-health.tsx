import { useState } from 'react';
import useSWR from 'swr';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import useI18n from 'i18n/use-i18n';
import { paths } from 'actions/paths';
import type { Query } from 'actions/api';
import ROUTES from 'utils/vars/routes';
import useConnectionHealth from 'hooks/cms/use-connection-health';
import FactList from 'components/general/fact-list';
import { secondaryButtonClass, smallButtonClass } from 'components/general/button/button-class';
import type * as Api from 'utils/shapes/api-types';

type Props = {
  connection: Api.AdminConnectionResponse;
};

const NO_RECORDS: Api.SupplierRecordResponse[] = [];

const Records = ({ connectionId, outcome }: { connectionId: number; outcome: string }) => {
  const { t, formatDate } = useI18n();
  const { data: records = NO_RECORDS } = useSWR<Api.SupplierRecordResponse[]>([paths.adminConnectionRecords(connectionId), { outcome } satisfies Query]);
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {records.map(record => (
        <li key={record.id} className="rounded-control border border-line p-3 text-sm">
          <span className="block font-semibold text-ink">{t('admin.connections.record', { key: record.externalKey, scope: record.scope })}</span>
          {record.outcomeDetail && <span className="block text-body">{record.outcomeDetail}</span>}
          <span className="block text-muted">{t('admin.connections.retrievedAt', { date: formatDate(new Date(record.retrievedAt), 'd MMM yyyy HH:mm') })}</span>
          <details className="mt-1">
            <summary className="cursor-pointer text-muted">{t('admin.connections.payload')}</summary>
            <pre className="m-0 mt-2 max-h-80 overflow-auto rounded-control bg-tint p-3 text-xs whitespace-pre-wrap">{record.payload}</pre>
          </details>
        </li>
      ))}
    </ul>
  );
};

const ConnectionHealth = ({ connection }: Props) => {
  const { t, formatDate } = useI18n();
  const { health, importOnce, sync, readOccupancy, reprocess, retryScope, acceptLoss } = useConnectionHealth(connection);
  const [chosenOutcome, setOutcome] = useState<string>();
  const outcome = chosenOutcome && health?.outcomes[chosenOutcome] !== undefined ? chosenOutcome : undefined;
  const when = (date?: string) => (date ? formatDate(new Date(date), 'd MMM yyyy HH:mm') : t('admin.connections.never'));
  const supplied = connection.provider !== 'LOCAL';

  return (
    <section className="flex flex-col gap-5 rounded-panel border border-line p-6">
      <div>
        <h2 className="m-0 text-lg font-semibold text-ink">{connection.name}</h2>
        <p className="m-0 mt-1 text-[15px] text-muted">{t('admin.connections.provider', { provider: connection.provider, status: t(`admin.connections.status.${connection.status}`) })}</p>
      </div>
      {health && health.warnings.length > 0 && (
        <ul className="m-0 flex list-none flex-col gap-2 rounded-control bg-danger-tint p-4">
          {health.warnings.map((warning, index) => (
            <li key={`${index}-${warning}`} className="flex gap-2 text-[15px] text-danger">
              <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
              {warning}
            </li>
          ))}
        </ul>
      )}
      {health && (
        <FactList
          facts={[
            { label: t('admin.connections.lastAttempt'), value: when(health.lastAttemptAt) },
            { label: t('admin.connections.lastComplete'), value: when(health.lastCompleteAt) },
            { label: t('admin.connections.supplierYachts'), value: String(health.supplierYachts ?? 0) },
            { label: t('admin.connections.listings'), value: String(health.listings ?? 0) },
            { label: t('admin.connections.searchable'), value: String(health.searchable ?? 0) },
            { label: t('admin.connections.staleListings'), value: `${health.staleListings ?? 0} / ${health.searchable ?? 0}` },
            { label: t('admin.connections.closedMarket'), value: String(health.outcomes.CLOSED_MARKET ?? 0) },
            {
              label: t('admin.connections.openReviews'),
              value: <Link href={ROUTES.ADMIN_PLACE_REVIEWS}>{String(health.openReviews ?? 0)}</Link>,
            },
          ]}
        />
      )}
      <div className="flex flex-wrap gap-3">
        {supplied && connection.canSync && (
          <button type="button" onClick={sync} className={secondaryButtonClass}>
            <RefreshCw className="size-4" aria-hidden />
            {t('admin.connections.sync')}
          </button>
        )}
        {supplied && connection.canImport && (
          <button type="button" onClick={importOnce} className={secondaryButtonClass}>{t('admin.connections.importOnce')}</button>
        )}
        {supplied && <button type="button" onClick={readOccupancy} className={secondaryButtonClass}>{t('admin.connections.occupancy')}</button>}
        {supplied && <button type="button" onClick={reprocess} className={secondaryButtonClass}>{t('admin.connections.reprocess')}</button>}
      </div>
      {health && Object.keys(health.outcomes).length > 0 && (
        <div>
          <h3 className="m-0 mb-2 text-base font-semibold text-ink">{t('admin.connections.outcomes')}</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(health.outcomes).map(([key, count]) => (
              <button
                key={key}
                type="button"
                aria-pressed={outcome === key}
                onClick={() => setOutcome(outcome === key ? undefined : key)}
                className={`${smallButtonClass} ${outcome === key ? 'bg-tint' : ''}`}
              >
                {t('admin.connections.outcome', { outcome: key, count })}
              </button>
            ))}
          </div>
          {outcome && <div className="mt-3"><Records connectionId={connection.id} outcome={outcome} /></div>}
        </div>
      )}
      {health && health.scopes.length > 0 && (
        <div className="overflow-x-auto">
          <h3 className="m-0 mb-2 text-base font-semibold text-ink">{t('admin.connections.scopes')}</h3>
          <table className="w-full border-collapse text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="py-2 pr-4 font-medium">{t('admin.connections.scope')}</th>
                <th className="py-2 pr-4 font-medium">{t('admin.connections.lastSuccess')}</th>
                <th className="py-2 pr-4 font-medium">{t('admin.connections.records')}</th>
                <th className="py-2 pr-4 font-medium">{t('admin.connections.failure')}</th>
                <th className="py-2 font-medium"><span className="sr-only">{t('admin.bookings.actions')}</span></th>
              </tr>
            </thead>
            <tbody>
              {health.scopes.map(scope => (
                <tr key={scope.id} className="border-t border-line align-top">
                  <td className="py-2 pr-4 whitespace-nowrap">{`${scope.kind} ${scope.scope}`}</td>
                  <td className="py-2 pr-4 whitespace-nowrap">{when(scope.lastSuccessAt)}</td>
                  <td className="py-2 pr-4">{scope.records ?? 0}</td>
                  <td className="py-2 pr-4 text-danger">
                    {scope.failure && `${scope.failure} (${when(scope.failedAt)})`}
                    {scope.acceptLoss && <span className="block text-muted">{t('admin.connections.lossAccepted')}</span>}
                  </td>
                  <td className="py-2">
                    <div className="flex justify-end gap-2">
                      {scope.failure && <button type="button" onClick={() => retryScope(scope.id)} className={smallButtonClass}>{t('admin.connections.retry')}</button>}
                      {scope.failure && scope.kind !== 'OCCUPANCY' && !scope.acceptLoss && (
                        <button type="button" onClick={() => acceptLoss(scope.id)} className={smallButtonClass}>{t('admin.connections.acceptLoss')}</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {health && health.runs.length > 0 && (
        <details>
          <summary className="cursor-pointer text-base font-semibold text-ink">{t('admin.connections.runs')}</summary>
          <ul className="m-0 mt-2 flex list-none flex-col gap-1 p-0 text-sm">
            {health.runs.map(run => (
              <li key={run.id} className={run.outcome === 'FAILED' ? 'text-danger' : 'text-body'}>
                {t('admin.connections.run', {
                  date: when(run.startedAt),
                  kind: run.kind ?? '',
                  scope: run.scope,
                  trigger: run.trigger ?? '',
                  outcome: run.outcome ?? '',
                  created: run.created ?? 0,
                  updated: run.updated ?? 0,
                  withdrawn: run.withdrawn ?? 0,
                  held: run.held ?? 0,
                })}
                {run.failure && ` ${run.failure}`}
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
};

export default ConnectionHealth;
