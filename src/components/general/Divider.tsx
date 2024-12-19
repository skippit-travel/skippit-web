import styles from 'components/general/Divider.module.css';

type Props = {
  className?: string,
};

const Divider = ({ className }: Props) => <div className={`${styles.divider} ${className}`} />;

export default Divider;
