import LayoutDefault from 'components/layout/LayoutDefault';
import BoatProfile from 'components/public/boat/BoatProfile';
import _data from 'components/public/boat/data.json';

const BoatPage = () => {
  const data = {
    ..._data,
    images: _data.images.map(image => image.url)
  }
  return (
    <LayoutDefault>
      <BoatProfile data={data} />
    </LayoutDefault>
  );
};

export default BoatPage;