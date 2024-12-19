import { useState, useEffect } from 'react';
import Link from 'components/general/link/Link';
import Typography from 'components/general/typography/Typography';
import styles from 'components/general/breadcrumb/Crumb.module.css';

type Props = {
	label: string;
	href?: string;
	isLast?: boolean;
	textGenerator: () => Promise<string>;
};

function Crumb({ label: defaultLabel, href, isLast, textGenerator }: Readonly<Props>) {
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

	if (isLast) {
		return <Typography color="primary">{label}</Typography>
	}
	return (
		<Link href={href} className={styles.link}>
			{label}
		</Link>
	);
}

export default Crumb;