import styles from 'components/general/divider.module.scss';

type Props = {
  className?: string,
};

const Divider = ({ className }: Props) => <div className={`${styles.divider} ${className}`} />;

export default Divider;
