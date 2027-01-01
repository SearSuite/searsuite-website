export abstract class ReferenceNavigationAdapter {
  /** Returns the teardown for this page's controls. */
  public abstract attach(): () => void;
}
