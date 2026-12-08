import { ReactNode } from 'react';
import styles from 'components/cms/general/cms-dashboard-paper.module.scss';

type Props = {
  title: string;
  children: ReactNode;
};

const CmsDashboardPaper = ({ title, children }: Props) => (
  <div className={styles.container}>
    <h3 className={styles.title}>{title}</h3>
    { children }
  </div>
);

export default CmsDashboardPaper;
