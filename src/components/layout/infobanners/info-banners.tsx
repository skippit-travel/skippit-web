import Grid from '@mui/material/Grid2';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';
import ExploreSharpIcon from '@mui/icons-material/ExploreSharp';
import Typography from '@mui/material/Typography';
import styles from 'components/layout/infobanners/info-banners.module.scss';

const InfoBanners = () => (
  <section className={styles.container}>
    <Grid container spacing={3}>
      <Grid size={{ sm: 12, md: 4 }} textAlign="center">
        <ExploreSharpIcon fontSize="large" className={styles.infoBannerIcon} />
        <Typography variant="h5" component="h2" className={styles.infoBannerHeading}>
          Find the skipper you need
        </Typography>
        <Typography variant="body1" component="p">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Praesentium aliquam placeat rem perferendis tempora sapiente.
        </Typography>
      </Grid>
      <Grid size={{ sm: 12, md: 4 }} textAlign="center">
        <WbSunnyIcon fontSize="large" className={styles.infoBannerIcon} />
        <Typography variant="h5" component="h2" gutterBottom className={styles.infoBannerHeading}>
          Experiences
        </Typography>
        <Typography variant="body1" component="p">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Praesentium aliquam placeat rem perferendis tempora sapiente.
        </Typography>
      </Grid>
      <Grid size={{ sm: 12, md: 4 }} textAlign="center">
        <BeachAccessIcon fontSize="large" className={styles.infoBannerIcon} />
        <Typography variant="h5" component="h2" gutterBottom className={styles.infoBannerHeading}>
          Skipper
        </Typography>
        <Typography variant="body1" component="p">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Praesentium aliquam placeat rem perferendis tempora sapiente.
        </Typography>
      </Grid>
    </Grid>
  </section>
);

export default InfoBanners;
