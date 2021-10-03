import PropTypes from 'prop-types';
import StarRateIcon from '@mui/icons-material/StarRate';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const RatingSC = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.space.xxxsmall};
`;
const RatingScoreSC = styled(Typography)`
`;
const RatingIconSC = styled(StarRateIcon)`
  color: ${props => props.theme.palette.rating.score};
`;
const RatingTotalReviewsSC = styled(Typography)`
  color: ${props => props.theme.palette.rating.totalReviews};
  font-size: ${props => props.theme.font.size.small};
  font-style: italic;
`;

const Rating = ({ score, totalReviews }) => (
  <RatingSC>
    <RatingIconSC />
    <RatingScoreSC variant="span">{score}</RatingScoreSC>
    <RatingTotalReviewsSC variant="span">{`(${totalReviews})`}</RatingTotalReviewsSC>
  </RatingSC>
);

Rating.propTypes = {
  score: PropTypes.number.isRequired,
  totalReviews: PropTypes.number.isRequired,
};

export default Rating;
