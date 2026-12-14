import useSWR from 'swr';
import { uniqBy } from 'lodash';
import { useParams } from 'next/navigation';
import useI18n from 'i18n/use-i18n';
import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import { paths } from 'actions/paths';
import useBookParams from 'hooks/book/use-book-params';
import Alert from 'components/general/alert';
import LayoutDefault from 'components/layout/layout-default';
import Yacht from 'components/public/product/yacht/yacht';
import { transformYacht } from 'utils/transform/transform-yacht';
import { YachtDef } from 'utils/shapes/product/yacht-shape';

const NO_DATES: Date[] = [];

const YachtPreviewPage = () => {
  const { t, locale } = useI18n();
  const params = useParams();
  const id = typeof params?.id === 'string' ? params.id : undefined;
  const { departure } = useBookParams();
  const { data } = useSWR<YachtDef>(id ? [paths.ownerYachtPreview(id), { locale }] : null);
  if (!data) return null;

  const points = uniqBy(data.departures.map(item => item.departure), 'ref');
  const point = points.find(item => item.ref === departure) ?? points[0];
  return (
    <LayoutDefault title={data.name || t('yachts.unnamed')}>
      <div className="mb-6">
        <Alert tone="success">{t('yachts.previewNote')}</Alert>
      </div>
      {point ? (
        <Yacht data={transformYacht(data, t)} point={point} points={points} guests="" availableDates={NO_DATES} onBook={() => undefined} />
      ) : (
        <p className="m-0 text-[15px] text-muted">{t('yachts.previewNoDeparture')}</p>
      )}
    </LayoutDefault>
  );
};

export default withAuth(YachtPreviewPage, [Permission.BUSINESS]);
