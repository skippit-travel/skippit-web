import styles from 'components/general/search/NoResults.module.scss';

const NoResults = ({ label }: { label: string }) => (
  <div className={styles.container}>
    <span className={styles.text}>
      {label}
    </span>
  </div>
);


export default NoResults;
