type Props = { count: number; className?: string };

const UnreadBadge = ({ count, className = '' }: Props) => {
  if (!count) return null;
  return (
    <span aria-hidden className={`flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-white ${className}`}>
      {count > 99 ? '99+' : count}
    </span>
  );
};

export default UnreadBadge;
