import PropTypes from 'prop-types';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const TitleSC = styled(Typography)`
  && {
    //margin-top: ${props => props.theme.space.small};
    margin-bottom: ${({ theme }) => theme.space.xxxsmall};
    font-size: ${({ theme }) => theme.font.size.xxlarge};
  }
`;
const DescriptionSC = styled(Typography)`
  && {
    display: block;
    margin-bottom: ${({ theme }) => theme.space.small};
    font-style: italic;
    color: ${({ theme }) => theme.palette.primary.light};
    font-size: ${({ theme }) => theme.font.size.small};
  }
`;

const ListingQuestion = ({ title, description }) => (
  <>
    <TitleSC variant="h6">{title}</TitleSC>
    <DescriptionSC variant="span">{description}</DescriptionSC>
  </>
);

ListingQuestion.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};

export default ListingQuestion;
