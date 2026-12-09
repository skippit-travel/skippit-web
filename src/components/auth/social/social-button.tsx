import Image from 'next/image';

type Props = { icon: string; label: string; onClick: () => void };

const SocialButton = ({ icon, label, onClick }: Props) => (
  <button
    type="button"
    onClick={onClick}
    className="flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-control border border-line bg-white px-5 font-sans text-base font-medium text-ink hover:bg-tint"
  >
    <Image width={20} height={20} src={icon} alt="" />
    {label}
  </button>
);

export default SocialButton;
