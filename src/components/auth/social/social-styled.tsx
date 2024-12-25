import Image from 'next/image';
import styles from 'components/auth/social/social-components.module.css';

export const SocialButton = (props: any) => <button {...props} className={`${styles.socialButton} ${props.className ?? ''}`} />;
export const SocialIcon = (props: any) => <Image {...props} alt={props.alt} className={`${styles.socialIcon} ${props.className ?? ''}`} />;
export const SocialText = (props: any) => <div {...props} className={`${styles.socialText} ${props.className ?? ''}`} />;
