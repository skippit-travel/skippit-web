export class LoadingService {
  register(loading) {
    this.loading = loading;
  }

  unregister() {
    this.loading = null;
  }

  show() {
    this.loading.show = true;
  }

  hide() {
    this.loading.show = false;
  }
}

const loadingService = new LoadingService();
export { loadingService };
