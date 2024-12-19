class ScreenSize {
  static mobileSmall = new ScreenSize(320);
  static mobile = new ScreenSize(576);
  static tablet = new ScreenSize(768);
  static laptop = new ScreenSize(992);
  static desktop = new ScreenSize(1200);
  static desktopLarge = new ScreenSize(1400);
  static desktopXLarge = new ScreenSize(2000);

  constructor(width) {
    this.width = width;
  }

  check(...screens) {
    return screens.includes(this);
  }
}

export default ScreenSize;
