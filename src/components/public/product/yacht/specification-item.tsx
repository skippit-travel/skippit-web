import styles from 'components/public/product/yacht/specification-item.module.scss';

type Props = {
  label: string;
  value: string | number;
};

const SpecificationItem = ({ label, value }: Props) => (
  <li className={styles.item}>
    <h4 className={styles.label}>{label}</h4>
    <span className={styles.value}>{value}</span>
  </li>
);

export default SpecificationItem;
