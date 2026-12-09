import useSWR from 'swr';
import Link from 'next/link';

type Props = {
  label: string;
  href: string;
  isLast?: boolean;
  hrefGenerator?: (() => Promise<string>) | null;
  textGenerator?: (() => Promise<string>) | null;
};

function Crumb({ label: defaultLabel, href: defaultHref, isLast, hrefGenerator, textGenerator }: Readonly<Props>) {
  const { data: label = defaultLabel } = useSWR(textGenerator ? ['crumb-label', defaultHref] : null, textGenerator ?? null);
  const { data: href = defaultHref } = useSWR(hrefGenerator ? ['crumb-href', defaultHref] : null, hrefGenerator ?? null);

  if (isLast) {
    return <span aria-current="page" className="font-medium text-ink">{label}</span>;
  }
  return (
    <Link href={href} className="text-muted no-underline hover:text-ink">
      {label}
    </Link>
  );
}

export default Crumb;
