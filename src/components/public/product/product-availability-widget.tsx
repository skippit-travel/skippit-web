import { ComponentProps } from 'react';
import ProductAvailabilityForm from 'components/public/product/product-availability-form';
import ProductAvailabilityWidgetMobile from 'components/public/product/product-availability-widget-mobile';

const ProductAvailabilityWidget = (props: ComponentProps<typeof ProductAvailabilityForm>) => (
  <>
    <div className="hidden rounded-panel bg-white p-6 shadow-raised lg:block">
      <ProductAvailabilityForm {...props} />
    </div>
    <ProductAvailabilityWidgetMobile {...props} />
  </>
);

export default ProductAvailabilityWidget;
