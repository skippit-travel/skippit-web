import PropTypes from 'prop-types';
import Link from 'next/link';
import styled from 'styled-components';

const CardSC = styled.div`
  padding: ${props => props.theme.space.xsmall};
  background: #fff;
  border-radius: max(0px,min(8px,((100vw - 4px) - 100%) * 9999)) / 8px;
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
`;
const LinkSC = styled(CardSC)`
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

const Card = ({ href, children, className }) => {
  if (href) return (
    <LinkSC href={href} as={Link} className={className}>
      {children}
    </LinkSC>
  )
  return (
    <CardSC className={className}>
      {children}
    </CardSC>
  );
}

Card.propTypes = {
  href: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};
Card.defaultProps = {
  className: '',
};

export default Card;
