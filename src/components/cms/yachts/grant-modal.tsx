import { useState } from 'react';
import useSWR from 'swr';
import useI18n from 'i18n/use-i18n';
import { paths } from 'actions/paths';
import Modal, { ModalActions } from 'components/layout/modal/modal';
import SelectInput from 'components/general/inputs/select-input';
import FieldFrame from 'components/general/inputs/field-frame';
import { controlClass } from 'components/general/inputs/control-class';
import { primaryButtonClass, secondaryButtonClass, smallButtonClass } from 'components/general/button/button-class';
import type * as Api from 'utils/shapes/api-types';

type Props = {
  grant: Api.AdminGrantResponse;
  connections: Api.AdminConnectionResponse[];
  onSave: (dto: Api.AdminGrantDto) => Promise<boolean>;
  onClose: () => void;
};

const RIGHTS = ['canImport', 'canSync', 'canBook', 'presentation', 'calendar'] as const;
type Right = (typeof RIGHTS)[number];

const NO_BOATS: Api.CatalogueBoatResponse[] = [];
const keyOf = (vessel: { scope: string; key: string }) => `${vessel.scope}:${vessel.key}`;

const GrantModal = ({ grant, connections, onSave, onClose }: Props) => {
  const { t } = useI18n();
  const usable = connections.filter(connection => connection.provider === grant.provider && connection.status === 'ACTIVE' && connection.owner == null);
  const [picked, setPicked] = useState<number>();
  const connection = picked ?? grant.connection ?? usable[0]?.id;
  const [vessels, setVessels] = useState(() => new Map(grant.vessels.map(vessel => [keyOf(vessel), vessel])));
  const [rights, setRights] = useState<Record<Right, boolean>>(() => Object.fromEntries(RIGHTS.map(right => [right, grant[right]])) as Record<Right, boolean>);
  const [isSaving, setIsSaving] = useState(false);
  const [extra, setExtra] = useState({ scope: '', key: '' });
  const { data: catalogue, isLoading } = useSWR<Api.CatalogueBoatResponse[]>(connection ? paths.adminYachtGrantCatalogue(connection) : null);
  const boats = catalogue ?? NO_BOATS;
  const granted = [...vessels.values()];
  const others = isLoading ? [] : granted.filter(vessel => !boats.some(boat => keyOf(boat) === keyOf(vessel)));

  const toggle = (vessel: Api.GrantVesselDto, checked: boolean) => {
    const next = new Map(vessels);
    if (checked) next.set(keyOf(vessel), { scope: vessel.scope, key: vessel.key });
    else next.delete(keyOf(vessel));
    setVessels(next);
  };

  const save = async () => {
    if (!connection) return;
    setIsSaving(true);
    if (await onSave({ connection, vessels: granted, ...rights })) onClose();
    else setIsSaving(false);
  };

  return (
    <Modal open onClose={onClose} title={t('yachts.grants.grantTitle', { owner: grant.ownerName })} description={t('yachts.grants.grantHelp', { account: grant.account })} dismissible={!isSaving}>
      <SelectInput
        name="connection"
        label={t('yachts.grants.connection')}
        value={connection}
        options={usable.map(item => ({ value: item.id, label: `${item.name} · ${item.account}` }))}
        onChange={value => {
          setPicked(Number(value));
          setVessels(new Map());
        }}
      />
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-2 text-sm font-medium text-ink">{t('yachts.grants.boats')}</legend>
        {boats.map(boat => (
          <label key={keyOf(boat)} className="flex items-start gap-2.5 text-[15px]">
            <input type="checkbox" checked={vessels.has(keyOf(boat))} onChange={event => toggle(boat, event.target.checked)} className="mt-0.5 size-[18px] accent-primary" />
            <span>
              {`${boat.name ?? boat.key}${boat.model ? ` · ${boat.model}` : ''}`}
              <span className="text-muted">{` · ${boat.operator ?? boat.scope}${boat.listing != null ? ` · #${boat.listing}` : ''}`}</span>
            </span>
          </label>
        ))}
        {others.map(vessel => (
          <label key={keyOf(vessel)} className="flex items-start gap-2.5 text-[15px] text-muted">
            <input type="checkbox" checked onChange={() => toggle(vessel, false)} className="mt-0.5 size-[18px] accent-primary" />
            {t('yachts.grants.notOffered', { key: vessel.key })}
          </label>
        ))}
        <div className="flex items-end gap-2">
          <FieldFrame label={t('yachts.grants.scope')} className="flex-1">
            <input name="scope" value={extra.scope} onChange={event => setExtra({ ...extra, scope: event.target.value })} className={`${controlClass()} h-10`} />
          </FieldFrame>
          <FieldFrame label={t('yachts.grants.key')} className="flex-1">
            <input name="key" value={extra.key} onChange={event => setExtra({ ...extra, key: event.target.value })} className={`${controlClass()} h-10`} />
          </FieldFrame>
          <button
            type="button"
            disabled={!extra.scope.trim() || !extra.key.trim()}
            onClick={() => {
              toggle({ scope: extra.scope.trim(), key: extra.key.trim() }, true);
              setExtra({ scope: '', key: '' });
            }}
            className={smallButtonClass}
          >
            {t('yachts.grants.addBoat')}
          </button>
        </div>
      </fieldset>
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-2 text-sm font-medium text-ink">{t('yachts.grants.rights')}</legend>
        {RIGHTS.map(right => (
          <label key={right} className="flex items-center gap-2.5 text-[15px]">
            <input type="checkbox" name={right} checked={rights[right]} onChange={event => setRights({ ...rights, [right]: event.target.checked })} className="size-[18px] accent-primary" />
            {t(`yachts.grant.right.${right}`)}
          </label>
        ))}
      </fieldset>
      <ModalActions>
        <button type="button" onClick={onClose} disabled={isSaving} className={secondaryButtonClass}>{t('ConfirmModal.cancel')}</button>
        <button type="button" onClick={save} disabled={isSaving || isLoading || !connection || granted.length === 0} className={primaryButtonClass}>{t('yachts.grants.grant')}</button>
      </ModalActions>
    </Modal>
  );
};

export default GrantModal;
