export class LoadingService {
  register(loading) {
    this.loading = loading;
  }

  unregister() {
    this.loading = null;
  }

  show() {
    if (!this.loading) return;
    this.loading.show = true;
  }

  hide() {
    if (!this.loading) return;
    this.loading.show = false;
  }
}

const loadingService = new LoadingService();
export { loadingService };
