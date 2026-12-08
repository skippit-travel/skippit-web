import useSWR from 'swr';
import Link from 'next/link';
import Typography from '@mui/material/Typography';
import styles from 'components/general/breadcrumb/Crumb.module.scss';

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
    return <Typography className={styles.current}>{label}</Typography>;
  }
  return (
    <Link href={href} className={styles.link}>
      {label}
    </Link>
  );
}

export default Crumb;
