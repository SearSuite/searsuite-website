export abstract class CopyFeedbackAdapter {
  /** Returns the teardown for this page's controls. */
  public abstract attach(): () => void;
}
