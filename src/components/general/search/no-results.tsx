import styles from 'components/general/search/no-results.module.scss';

const NoResults = ({ label }: { label: string }) => (
  <div className={styles.container}>
    <span className={styles.text}>
      {label}
    </span>
  </div>
);


export default NoResults;
