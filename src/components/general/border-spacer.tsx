import styles from 'components/general/border-spacer.module.scss';

type Props = {
  hideOnMobile?: boolean;
  className?: string;
};

const BorderSpacer = ({ hideOnMobile = false, className = '' }: Props) => (
  <div className={`${styles.spacer} ${hideOnMobile ? styles.hideOnMobile : ''} ${className}`} />
);

export default BorderSpacer;
