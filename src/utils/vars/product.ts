import type * as Api from 'utils/shapes/api-types';

const Product = {
  SKIPPER: 'SKIPPER',
  YACHT: 'YACHT',
} as const satisfies Record<string, Api.ProductType>;
type Product = (typeof Product)[keyof typeof Product];

export default Product;
