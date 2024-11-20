import { useState } from 'react';
import PropTypes from 'prop-types';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from 'components/general/typography/Typography';
import TripPlannerWidget from 'components/public/search/TripPlannerWidget';
import SearchYachtsWidget from 'components/public/search/SearchYachtsWidget';
import SearchSkipperWidget from 'components/public/search/SearchSkipperWidget';
import styles from 'components/public/search/SearchWidget.module.scss';

const SearchWidget = ({ locations, licenceTypes, filters, onSearch, className }) => {
  const [tab, setTab] = useState(0);
  return (
    <section className={`${styles.wrapper} ${className ?? ''}`}>
      <div className={styles.copyWrapper}>
        <Typography color="inherit" align="center" variant="h2" component="h2" sx={{ fontWeight: 'bold' }}>
          Find your skipper
        </Typography>
        <Typography color="inherit" align="center" variant="subtitle1" component="p">
          Through our list of skippers find the professional you need for your travels.
        </Typography>
      </div>
      <div className={styles.searchWrapper}>
        <Tabs value={tab} onChange={(e, selected) => setTab(selected)} variant="standard" className={styles.tabs}>
          <Tab value={0} label="Skippers" className={styles.tab}></Tab>
          <Tab value={1} label="Yachts" className={styles.tab}></Tab>
          <Tab value={2} label="Planner" className={styles.tab}></Tab>
        </Tabs>
        <div className={styles.content}>
          {tab === 0 && <SearchSkipperWidget />}
          {tab === 1 && <SearchYachtsWidget />}
          {tab === 2 && <TripPlannerWidget />}
        </div>
      </div>
    </section>
  );
};

SearchWidget.propTypes = {
  locations: PropTypes.array.isRequired,
  licenceTypes: PropTypes.array.isRequired,
  filters: PropTypes.object.isRequired,
  onSearch: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default SearchWidget;
