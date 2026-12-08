import { useState } from 'react';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { SearchOptions } from 'utils/types/search';
import Typography from 'components/general/typography/Typography';
import TripPlannerWidget from 'components/public/search/TripPlannerWidget';
import Product from 'utils/vars/Product';
import SearchProductWidget from 'components/public/search/SearchProductWidget';
import styles from 'components/public/search/SearchWidget.module.scss';

type Props = {
  options: SearchOptions;
  className?: string;
};

const SearchWidget = ({ options, className }: Props) => {
  const [tab, setTab] = useState(0);
  return (
    <section className={`${styles.wrapper} ${className ?? ''}`}>
      <div className={styles.copyWrapper}>
        <Typography color="inherit" align="center" variant="h2" component="h2" className={styles.title}>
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
          {tab === 0 && <SearchProductWidget product={Product.SKIPPER} options={options} />}
          {tab === 1 && <SearchProductWidget product={Product.YACHT} options={options} />}
          {tab === 2 && <TripPlannerWidget />}
        </div>
      </div>
    </section>
  );
};

export default SearchWidget;
