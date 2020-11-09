import { PureComponent } from 'react';
import { loadingService } from 'components/general/loading/LoadingService';
import { LoadingSC, EllipsisSC, EllipsisDotSC } from 'components/general/loading/loading-styled';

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
      <LoadingSC>
        <EllipsisSC>
          <EllipsisDotSC />
          <EllipsisDotSC />
          <EllipsisDotSC />
          <EllipsisDotSC />
        </EllipsisSC>
      </LoadingSC>
    );
  }
}

export default Loading;
