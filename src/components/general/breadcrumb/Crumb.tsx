import { useState, useEffect } from 'react';
import Link from 'components/general/link/Link';
import Typography from 'components/general/typography/Typography';
import styles from 'components/general/breadcrumb/Crumb.module.css';

type Props = {
  label: string;
  href?: string;
  isLast?: boolean;
  hrefGenerator: () => Promise<string>;
  textGenerator: () => Promise<string>;
};

function Crumb({ label: defaultLabel, href, isLast, hrefGenerator, textGenerator }: Readonly<Props>) {
  const [url, setUrl] = useState<string | undefined>(href);
  const [label, setLabel] = useState<string>(defaultLabel);

  useEffect(() => {
    if (textGenerator) {
      async function fetchLabel() {
        const finalLabel = await textGenerator();
        setLabel(finalLabel);
      }
      fetchLabel();
    }
  }, [textGenerator]);

  useEffect(() => {
    if (hrefGenerator) {
      async function fetchHref() {
        const finalHref = await hrefGenerator();
        setUrl(finalHref);
      }
      fetchHref();
    }
  }, [hrefGenerator]);

  if (isLast) {
    return <Typography color="primary">{label}</Typography>;
  }
  return (
    <Link href={url} className={styles.link}>
      {label}
    </Link>
  );
}

export default Crumb;
