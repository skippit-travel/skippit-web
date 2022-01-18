import PropTypes from 'prop-types';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Link from 'components/general/link/Link';
import styled from 'styled-components';

const SettingsItemSC = styled(Link)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${props => props.theme.space.large};
  box-shadow: 0 1px 3px 0 rgba(0,0,0,0.2);
  border-radius: 10px;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;
const LeftSC = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${props => props.theme.space.small};
`;
const TitleSC = styled.span`
  font-weight: 500;
  font-size: ${props => props.theme.font.size.large};
`;
const DescriptionSC = styled.span`
  font-weight: 300;
  font-size: ${props => props.theme.font.size.medium};
`;

const SettingsItem = ({ href, icon, title, description }) => (
  <SettingsItemSC href={href}>
    <LeftSC>
      { icon ?? null }
      <TitleSC>{title}</TitleSC>
      <DescriptionSC>{description}</DescriptionSC>
    </LeftSC>
    <NavigateNextIcon />
  </SettingsItemSC>
);

SettingsItem.propTypes = {
  href: PropTypes.string.isRequired,
  icon: PropTypes.node,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
};

export default SettingsItem;
