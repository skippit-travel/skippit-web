import styles from 'components/general/Divider.module.scss';

type Props = {
  className?: string,
};

const Divider = ({ className }: Props) => <div className={`${styles.divider} ${className}`} />;

export default Divider;
