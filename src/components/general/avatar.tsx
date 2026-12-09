import Image from 'next/image';
import type { ImageUrls } from 'utils/shapes/general/image-shape';

type Props = { name?: string; photo?: ImageUrls; className?: string };

const Avatar = ({ name = '', photo, className = 'size-10 text-base' }: Props) => (
  <span className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-tint font-display font-semibold text-ink ${className}`}>
    {photo ? <Image src={photo.thumbnail} alt="" fill sizes="56px" className="object-cover" /> : name.slice(0, 1).toUpperCase()}
  </span>
);

export default Avatar;
