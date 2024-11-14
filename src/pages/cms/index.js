import { Permission, withAuth } from 'auth';
import Button from 'components/general/button';
import useNausysSync from 'hooks/cms/useNausysSync';
import LayoutCms from 'components/layout/cms/LayoutCms';
import CmsDashboardPaper from 'components/cms/general/CmsDashboardPaper';
import styled from 'styled-components';

const DashboardSC = styled.div`
  display: grid;
  grid-gap: ${props => props.theme.space.small};
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
`;
const LastUpdateSC = styled.span`
  display: block;
  color: ${props => props.theme.palette.primary.light};
  font-size: ${props => props.theme.font.size.small};
  margin-bottom: ${props => props.theme.space.small};
`;

const CmsDashboard = () => {
  const [nausysSync, doCommonsSync, doYachtsSYnc] = useNausysSync();
  return (
    <LayoutCms>
      <DashboardSC>
        <CmsDashboardPaper title="Nausys commons last sync">
          {!!nausysSync.commons && <LastUpdateSC>{nausysSync.commons}</LastUpdateSC>}
          <Button color="primary" variant="contained" onClick={doCommonsSync}>
            Sync Now
          </Button>
        </CmsDashboardPaper>
        <CmsDashboardPaper title="Nausys yachts last sync">
          {!!nausysSync.yachts && <LastUpdateSC>{nausysSync.yachts}</LastUpdateSC>}
          <Button color="primary" variant="contained" onClick={doYachtsSYnc}>
            Sync Now
          </Button>
        </CmsDashboardPaper>
      </DashboardSC>
    </LayoutCms>
  );
};

export default withAuth(CmsDashboard, [Permission.ADMIN]);
