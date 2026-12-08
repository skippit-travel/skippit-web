import Typography from 'components/general/typography/Typography';
import styles from 'components/public/newsletter/LaunchNewsletterDescription.module.scss';

type Props = {
  className?: string;
};

const LaunchNewsletterDescription = ({ className = '' }: Props) => {
  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.background}>
        <Typography
          color="inherit"
          align="center"
          variant="h4"
          component="h1"
          marked="center"
          className={styles.typography}
        >
          Hire the best crew and create your own sailing adventure
        </Typography>
        <Typography
          color="inherit"
          align="center"
          variant="subtitle1"
          component="h2"
          className={styles.typography}
        >
          Create your account and get hired! Let us do the work and find your
          customers
        </Typography>
        <Typography
          color="inherit"
          align="center"
          variant="body1"
          className={styles.typography}
          gutterBottom
        >
          Our mission is to create an environment and help crew members achieve
          their full professional potential. We will give you the freedom to set
          your own price and break the market standards. You will always have
          the chance to review any request from your customers while having the
          freedom to accept or reject it. If you are new to the market and
          struggling to find customers join us and we will help you out! Promote
          yourself as you desire, through photos, text or just a great punch
          line. You will always get payed on time, legally and with full
          transparency.
        </Typography>
        <Typography
          color="inherit"
          align="center"
          variant="body1"
          className={styles.typography}
          gutterBottom
        >
          If you are a Skipper, Host/Hostess, Deckhand or a Cook and want to be
          part of Skippit, signup below and help us make it happen! We will keep
          you posted with any updates! transparency.
        </Typography>
      </div>
    </div>
  );
};

export default LaunchNewsletterDescription;
