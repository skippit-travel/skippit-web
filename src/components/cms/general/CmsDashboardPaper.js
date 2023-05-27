import PropTypes from 'prop-types';
import styled from 'styled-components';

const ContainerSC = styled.div`
  padding: ${props => props.theme.space.medium};
  box-shadow: 0 0 2px 0 rgba(0,0,0,0.2);
  border-radius: 4px;
`;
const TitleSC = styled.h3`
  font-weight: 500;
  margin-bottom: ${props => props.theme.space.xxsmall};
`;

const CmsDashboardPaper = ({ title, children }) => (
  <ContainerSC>
    <TitleSC>{title}</TitleSC>
    { children }
  </ContainerSC>
);
CmsDashboardPaper.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default CmsDashboardPaper;
