import { CopyFeedbackAdapter } from '../adapters/CopyFeedbackAdapter';

export class WebCopyFeedback extends CopyFeedbackAdapter {
  public attach(): () => void {
    const releases = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-copy]'), button => {
      const previous = button.textContent;
      let timer: number | undefined;
      let disposed = false;
      const copy = async () => {
        await navigator.clipboard.writeText(button.dataset['copy'] ?? '');
        if (disposed) return;
        window.clearTimeout(timer);
        button.textContent = 'Copied';
        timer = window.setTimeout(() => { button.textContent = previous; }, 1400);
      };
      button.addEventListener('click', copy);
      return () => {
        disposed = true;
        button.removeEventListener('click', copy);
        window.clearTimeout(timer);
        button.textContent = previous;
      };
    });
    return () => releases.forEach(release => release());
  }
}
