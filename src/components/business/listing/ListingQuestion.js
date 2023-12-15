import PropTypes from 'prop-types';
import Typography from 'components/general/typography/Typography';
import styled from 'styled-components';

const TitleSC = styled(Typography)`
  && {
    margin-bottom: ${({ theme }) => theme.space.xxxsmall};
    font-size: ${({ theme }) => theme.font.size.xxxlarge};
  }
`;
const DescriptionSC = styled(Typography)`
  && {
    display: block;
    margin-bottom: ${({ theme }) => theme.space.small};
    font-style: italic;
    line-height: 1.5;
    color: ${({ theme }) => theme.palette.primary.light};
    font-size: ${({ theme }) => theme.font.size.small};
  }
`;

const ListingQuestion = ({ title, description }) => (
  <>
    <TitleSC variant="h6">{title}</TitleSC>
    { description && <DescriptionSC variant="span">{description}</DescriptionSC> }
  </>
);

ListingQuestion.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
};

export default ListingQuestion;
