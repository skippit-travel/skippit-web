import React from 'react';
import styled from 'styled-components';
import Grid from '@mui/material/Grid';
import Typography from 'components/general/typography/Typography';

import ExploreSharpIcon from '@mui/icons-material/ExploreSharp';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';

const InfoBannerSC = styled.section`
  display: flex;
  width: 100%;
  max-width: ${props => props.theme.width.desktop};
  padding: ${props => props.theme.space.xlarge};
  margin: 0 auto;
  ${({ theme }) => theme.breakpoints.lgdesktop`
    padding-left: 0;
    padding-right: 0;
  `}
`;

const InfoBannerIconSC = styled(
  ({ component, ...props }) => React.cloneElement(component, props),
)`
  margin-bottom: ${props => props.theme.space.small};
`;

const InfoBannerHeadingSC = styled(Typography)`
  && {
    margin-bottom: ${props => props.theme.space.small};
  }
`;

const InfoBanners = () => (
  <InfoBannerSC>
    <Grid container spacing={3}>
      <Grid item sm={12} md={4} align="center">
        <InfoBannerIconSC component={<ExploreSharpIcon fontSize="large" />} />
        <InfoBannerHeadingSC color="inherit" variant="h5" component="h2">
          Find the skipper you need
        </InfoBannerHeadingSC>
        <Typography color="inherit" variant="p" marked="center" paragraph>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Praesentium aliquam placeat rem perferendis tempora sapiente.
        </Typography>
      </Grid>
      <Grid item sm={12} md={4} align="center">
        <InfoBannerIconSC component={<WbSunnyIcon fontSize="large" />} />
        <InfoBannerHeadingSC color="inherit" variant="h5" component="h2" gutterBottom>
          Experiences
        </InfoBannerHeadingSC>
        <Typography color="inherit" variant="p" marked="center" paragraph>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Praesentium aliquam placeat rem perferendis tempora sapiente.
        </Typography>
      </Grid>
      <Grid item sm={12} md={4} align="center">
        <InfoBannerIconSC component={<BeachAccessIcon fontSize="large" />} />
        <InfoBannerHeadingSC color="inherit" variant="h5" component="h2" gutterBottom>
          Skipper
        </InfoBannerHeadingSC>
        <Typography color="inherit" variant="p" marked="center" paragraph>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Praesentium aliquam placeat rem perferendis tempora sapiente.
        </Typography>
      </Grid>
    </Grid>
  </InfoBannerSC>
);

export default InfoBanners;
