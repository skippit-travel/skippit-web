import Image from 'next/image';
import { ArrowLeft, ArrowRight, Trash2 } from 'lucide-react';
import useI18n from 'i18n/use-i18n';
import FileButton from 'components/business/yachts/file-button';
import { iconButtonClass } from 'components/general/button/button-class';
import type * as Api from 'utils/shapes/api-types';

type Props = {
  photos: Api.OwnerYachtPhoto[];
  editable: boolean;
  onUpload: (file: File) => void;
  onOrder: (ids: number[]) => void;
  onDelete: (photo: Api.OwnerYachtPhoto) => void;
};

const YachtPhotos = ({ photos, editable, onUpload, onOrder, onDelete }: Props) => {
  const { t } = useI18n();
  const uploaded = photos.flatMap(photo => (photo.id != null && !photo.remote ? [photo.id] : []));

  const move = (id: number, offset: number) => {
    const from = uploaded.indexOf(id);
    const to = from + offset;
    if (to < 0 || to >= uploaded.length) return;
    const order = [...uploaded];
    [order[from], order[to]] = [order[to], order[from]];
    onOrder(order);
  };

  return (
    <div className="flex flex-col gap-4">
      {photos.length === 0 && <p className="m-0 text-[15px] text-muted">{t('yachts.photos.empty')}</p>}
      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4">
        {photos.map((photo, index) => {
          const uploadedId = photo.remote ? undefined : photo.id;
          return (
            <li key={photo.id ?? photo.image.original} className="flex flex-col gap-1.5" data-remote={photo.remote}>
              <Image width={200} height={150} src={photo.image.small} alt={t('yachts.photos.alt', { index: index + 1 })} className="aspect-[4/3] w-full rounded-control object-cover ring-1 ring-line" />
              <div className="flex items-center gap-1">
                <span className="flex-1 text-xs text-muted">{photo.remote ? t('yachts.photos.remote') : ''}</span>
                {editable && uploadedId != null && (
                  <>
                    <button type="button" aria-label={t('yachts.photos.earlier')} onClick={() => move(uploadedId, -1)} className={`${iconButtonClass} text-ink hover:bg-tint`}><ArrowLeft className="size-4" aria-hidden /></button>
                    <button type="button" aria-label={t('yachts.photos.later')} onClick={() => move(uploadedId, 1)} className={`${iconButtonClass} text-ink hover:bg-tint`}><ArrowRight className="size-4" aria-hidden /></button>
                  </>
                )}
                {editable && (
                  <button type="button" aria-label={t('yachts.photos.delete', { index: index + 1 })} onClick={() => onDelete(photo)} className={`${iconButtonClass} text-danger hover:bg-danger-tint`}><Trash2 className="size-4" aria-hidden /></button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {editable && <div><FileButton name="photo" label={t('yachts.photos.add')} accept="image/jpeg,image/png" onFile={onUpload} /></div>}
    </div>
  );
};

export default YachtPhotos;
