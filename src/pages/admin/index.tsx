import Permission from 'auth/permission';
import withAuth from 'auth/with-auth';
import Button from '@mui/material/Button';
import useNausysSync from 'hooks/cms/use-nausys-sync';
import LayoutCms from 'components/layout/cms/layout-cms';
import CmsDashboardPaper from 'components/cms/general/cms-dashboard-paper';
import useNausysDeleteAvailabilities from 'hooks/cms/use-nausys-delete-availabilities';
import styles from 'pages/admin/cms-dashboard.module.scss';

const CmsDashboard = () => {
  const deleteAvailabilities = useNausysDeleteAvailabilities();
  const [nausysSync, doCommonsSync, doYachtsSYnc] = useNausysSync();
  return (
    <LayoutCms>
      <div className={styles.dashboard}>
        <CmsDashboardPaper title="Nausys commons last sync">
          {!!nausysSync.commons && <span className={styles.lastUpdate}>{nausysSync.commons}</span>}
          <Button color="primary" variant="contained" onClick={doCommonsSync}>
            Sync Now
          </Button>
        </CmsDashboardPaper>
        <CmsDashboardPaper title="Nausys yachts last sync">
          {!!nausysSync.yachts && <span className={styles.lastUpdate}>{nausysSync.yachts}</span>}
          <div className={styles.buttons}>
            <Button color="primary" variant="contained" onClick={doYachtsSYnc}>
              Sync Now
            </Button>
            <Button color="error" variant="contained" onClick={deleteAvailabilities}>
              Delete availabilities
            </Button>
          </div>
        </CmsDashboardPaper>
      </div>
    </LayoutCms>
  );
};

export default withAuth(CmsDashboard, [Permission.ADMIN]);
