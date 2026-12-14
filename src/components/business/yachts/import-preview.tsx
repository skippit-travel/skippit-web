import { useState } from 'react';
import Link from 'next/link';
import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import api from 'actions/api';
import { paths } from 'actions/paths';
import ROUTES from 'utils/vars/routes';
import useApiAction from 'hooks/listings/use-api-action';
import SelectInput from 'components/general/inputs/select-input';
import { primaryButtonClass } from 'components/general/button/button-class';
import type * as Api from 'utils/shapes/api-types';

type Props = { grantId: number; ownYachts: Api.OwnerYachtTeaserResponse[]; onImported: () => unknown };

const NEW_LISTING = 'new';
const PICKABLE: Api.PreviewOutcome[] = ['NEW', 'KNOWN', 'POSSIBLE_MATCH', 'MINE'];

const ImportPreview = ({ grantId, ownYachts, onImported }: Props) => {
  const { t } = useI18n();
  const run = useApiAction();
  const { data: preview, mutate } = useSWR<Api.OwnerImportPreviewResponse>(paths.ownerConnectionPreview(grantId));
  const [chosen, setChosen] = useState<Record<string, string>>({});
  const [mode, setMode] = useState<Api.ImportMode>();
  const [presentation, setPresentation] = useState(true);
  const [calendar, setCalendar] = useState(true);
  const [results, setResults] = useState<Api.ImportResult[]>([]);
  const [committing, setCommitting] = useState(false);
  if (!preview) return null;

  const modes: Api.ImportMode[] = [...(preview.sync ? ['SYNC' as const] : []), ...(preview.once ? ['ONCE' as const] : [])];
  const activeMode = mode ?? modes[0];
  const keyOf = (boat: Api.PreviewBoat) => `${boat.scope}:${boat.key}`;

  const targets = (boat: Api.PreviewBoat) => {
    const claim = boat.listing != null ? [{ value: String(boat.listing), label: t(boat.outcome === 'MINE' ? 'yachts.import.reconnect' : 'yachts.import.claim', { name: boat.listingName ?? boat.listing }) }] : [];
    if (boat.outcome === 'KNOWN' || boat.outcome === 'MINE') return claim;
    const own = ownYachts.filter(yacht => yacht.id !== boat.listing).map(yacht => ({ value: String(yacht.id), label: t('yachts.import.connectOwn', { name: yacht.name ?? yacht.id }) }));
    return [{ value: NEW_LISTING, label: t('yachts.import.newListing') }, ...claim, ...own];
  };

  const toggle = (boat: Api.PreviewBoat, checked: boolean) => {
    const next = { ...chosen };
    if (checked) next[keyOf(boat)] = targets(boat)[0].value;
    else delete next[keyOf(boat)];
    setChosen(next);
  };

  const commit = async () => {
    if (!activeMode || committing) return;
    const boats = preview.boats
      .filter(boat => chosen[keyOf(boat)])
      .map(boat => {
        const target = chosen[keyOf(boat)];
        return { scope: boat.scope, key: boat.key, expected: boat.outcome, listing: target === NEW_LISTING ? undefined : Number(target) };
      });
    setCommitting(true);
    const result = await run(api.post<Api.OwnerImportResponse>(paths.ownerConnectionImports(grantId), { mode: activeMode, presentation: preview.presentation && presentation, calendar: preview.calendar && calendar, boats }));
    setCommitting(false);
    if (!result.ok) return;
    setResults(result.data.results);
    setChosen({});
    await mutate();
    await onImported();
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-4">
        {modes.length > 0 && (
          <SelectInput
            name="mode"
            label={t('yachts.import.mode')}
            value={activeMode}
            options={modes.map(item => ({ value: item, label: t(`yachts.import.mode.${item}`) }))}
            onChange={value => setMode(modes.find(item => item === value))}
            className="min-w-56"
          />
        )}
        {preview.presentation && (
          <label className="flex items-center gap-2 text-[15px]">
            <input type="checkbox" name="presentation" checked={presentation} onChange={event => setPresentation(event.target.checked)} className="size-[18px] accent-primary" />
            {t('yachts.import.presentation')}
          </label>
        )}
        {preview.calendar && (
          <label className="flex items-center gap-2 text-[15px]">
            <input type="checkbox" name="calendar" checked={calendar} onChange={event => setCalendar(event.target.checked)} className="size-[18px] accent-primary" />
            {t('yachts.import.calendar')}
          </label>
        )}
      </div>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {preview.boats.map(boat => {
          const key = keyOf(boat);
          const options = targets(boat);
          const pickable = PICKABLE.includes(boat.outcome) && options.length > 0;
          return (
            <li key={key} className="flex flex-col gap-2 rounded-control border border-line px-4 py-3 sm:flex-row sm:items-center" data-boat={boat.name ?? boat.key} data-outcome={boat.outcome}>
              <label className="flex min-w-0 flex-1 items-start gap-3">
                <input type="checkbox" disabled={!pickable} checked={Boolean(chosen[key])} onChange={event => toggle(boat, event.target.checked)} className="mt-1 size-[18px] accent-primary" aria-label={t('yachts.import.choose', { name: boat.name ?? boat.key })} />
                <span className="flex min-w-0 flex-col">
                  <span className="font-semibold text-ink">{boat.name ?? boat.key}{boat.model ? ` · ${boat.model}` : ''}</span>
                  <span className="text-sm text-muted">
                    {t(`yachts.outcome.${boat.outcome}`)}
                    {boat.listingName ? ` · ${boat.listingName}` : ''}
                    {boat.operator ? ` · ${boat.operator}` : ''}
                    {` · ${t('yachts.import.departures', { smart_count: boat.departures })}`}
                  </span>
                  {boat.detail && <span className="text-sm text-muted">{boat.detail}</span>}
                </span>
              </label>
              {chosen[key] && options.length > 1 && (
                <SelectInput name={`target-${key}`} value={chosen[key]} options={options} onChange={value => setChosen({ ...chosen, [key]: String(value) })} className="sm:w-72" />
              )}
            </li>
          );
        })}
      </ul>
      <div>
        <button type="button" onClick={commit} disabled={committing || !activeMode || Object.keys(chosen).length === 0} className={primaryButtonClass}>{t('yachts.import.commit')}</button>
      </div>
      {results.length > 0 && (
        <ul className="m-0 flex list-none flex-col gap-1 p-0 text-[15px]" aria-label={t('yachts.import.results')}>
          {results.map(result => (
            <li key={`${result.scope}:${result.key}`} data-result={result.outcome}>
              {t(`yachts.result.${result.outcome}`, { key: result.key })}
              {result.detail ? ` · ${result.detail}` : ''}
              {result.listing != null && result.outcome !== 'REFUSED' && result.outcome !== 'CLAIM_DRAFTED' && (
                <>
                  {' · '}
                  <Link href={ROUTES.BUSINESS_LISTINGS_YACHT(result.listing)} className="font-semibold text-primary">{t('yachts.edit')}</Link>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ImportPreview;
