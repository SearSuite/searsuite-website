export abstract class SiteMenuAdapter {
  /** Returns the teardown for this page's controls. */
  public abstract attach(): () => void;
}
