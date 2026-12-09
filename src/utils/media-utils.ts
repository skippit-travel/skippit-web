import EXIF from 'exif-js';
import type { ImageUrls } from 'utils/shapes/general/image-shape';
import type { SkipperTeaserDef } from 'utils/shapes/product/skipper-def';
import type { YachtTeaserDef } from 'utils/shapes/product/yacht-shape';

const userPlaceholder = '/img/user-placeholder-160.png';
const logoPlaceholder = '/img/logo-placeholder-200.png';
const imagePlaceholder = '/img/image-placeholder.jpg';

const placeholder = (url: string): ImageUrls => ({ original: url, thumbnail: url, small: url, medium: url, large: url });

export function getUserPlaceholderImage() {
  return placeholder(userPlaceholder);
}

export function getLogoPlaceholderImage() {
  return placeholder(logoPlaceholder);
}

export function getProductThumbnail(product: SkipperTeaserDef | YachtTeaserDef) {
  return 'user' in product ? product.user?.photo?.thumbnail ?? userPlaceholder : product.image?.thumbnail ?? imagePlaceholder;
}

export function extractExif(file: File) {
  return new Promise<{ orientation?: number }>(resolve =>
    // exif-js types declare a URL string, but getData reads File and image objects
    EXIF.getData(file as unknown as string, function (this: unknown) {
      resolve({ orientation: EXIF.getTag(this, 'Orientation') });
    })
  );
}

export async function getFormData(file: File, props: Record<string, string | number | false | null | undefined>) {
  const exif = await extractExif(file);

  const formData = new FormData();
  formData.append('file', file);
  formData.append('meta', JSON.stringify({ orientation: exif.orientation }));

  Object.entries(props).forEach(([key, value]) => value && formData.append(key, String(value)));

  return formData;
}
