import { PureComponent } from 'react';
import { loadingService } from 'components/general/loading/LoadingService';
import styles from 'components/general/loading/Loading.module.scss';

class Loading extends PureComponent {
  constructor(props) {
    super(props);
    loadingService.register(this);
    this.state = {
      isLoading: false,
      renderLoading: false,
    };
  }

  componentDidUpdate() {
    const { isLoading } = this.state;
    if (!isLoading) {
      this.setState({ renderLoading: false });
    }
    if (isLoading) {
      const showLoading = () => {
        this.setState({ renderLoading: true });
      };
      setTimeout(showLoading.bind(this), 200);
    }
  }

  componentWillUnmount() {
    loadingService.unregister();
  }

  set show(show) {
    this.setState({ isLoading: show });
  }

  render() {
    const { isLoading, renderLoading } = this.state;
    if (!isLoading || !renderLoading) return null;
    return (
      <div className={styles.loading}>
        <div className={styles.ellipsis}>
          <div className={styles.ellipsisDot} />
          <div className={styles.ellipsisDot} />
          <div className={styles.ellipsisDot} />
          <div className={styles.ellipsisDot} />
        </div>
      </div>
    );
  }
}

export default Loading;
