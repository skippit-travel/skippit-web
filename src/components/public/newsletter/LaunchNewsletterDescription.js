import PropTypes from 'prop-types';
import useI18n from 'i18n/useI18n';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const ContainerSC = styled.div`
  padding: ${(props) => props.theme.space.xlarge};
`;
const TypographySC = styled(Typography)`
  &:not(:last-child) {
    margin-bottom: ${(props) => props.theme.space.large};
  }
`;

const BackgroundShareSC = styled.div`
  background-color: rgba(255,255,255,0.85);
  border-radius: 8px;
  padding: ${(props) => props.theme.space.small};
  box-shadow: 0px 16px 32px rgb(0 0 0 / 15%), 0px 3px 8px rgb(0 0 0 / 10%);
`;

const LaunchNewsletterDescription = ({ className }) => {
  const { t } = useI18n();
  return (
    <ContainerSC className={className}>
      <BackgroundShareSC>
        <TypographySC
          color="inherit"
          align="center"
          variant="h4"
          component="h1"
          marked="center"
        >
          Hire the best crew and create your own sailing adventure
        </TypographySC>
        <TypographySC
          color="inherit"
          align="center"
          variant="subtitle1"
          component="h2"
        >
          Create your account and get hired! Let us do the work and find your
          customers
        </TypographySC>
        <TypographySC
          color="inherit"
          align="center"
          variant="body1"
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
        </TypographySC>
        <TypographySC
          color="inherit"
          align="center"
          variant="body1"
          gutterBottom
        >
          If you are a Skipper, Host/Hostess, Deckhand or a Cook and want to be
          part of Skippit, signup below and help us make it happen! We will keep
          you posted with any updates! transparency.
        </TypographySC>
      </BackgroundShareSC>
    </ContainerSC>
  );
};

LaunchNewsletterDescription.propTypes = {
  className: PropTypes.string,
};

export default LaunchNewsletterDescription;
