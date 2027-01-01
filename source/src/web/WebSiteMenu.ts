import { SiteMenuAdapter } from '../adapters/SiteMenuAdapter';

export class WebSiteMenu extends SiteMenuAdapter {
  public attach(): () => void {
    const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-button]');
    const menu = document.querySelector<HTMLElement>('[data-menu]');
    if (!menuButton) return () => {};
    const toggle = () => {
      const isOpen = menu?.classList.toggle('is-open') ?? false;
      menuButton.setAttribute('aria-expanded', String(isOpen));
    };
    menuButton.addEventListener('click', toggle);
    return () => menuButton.removeEventListener('click', toggle);
  }
}
