export abstract class GuideNavigationAdapter {
  /** Returns the teardown for this page's controls. */
  public abstract attach(): () => void;
}
