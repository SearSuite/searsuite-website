import { attachSidebarResizeHandle } from 'searsuite-components/sidebar-resize';
import { attachBackToTop } from 'searsuite-components/back-to-top';
import type { CopyFeedbackAdapter } from '../adapters/CopyFeedbackAdapter';
import type { SiteMenuAdapter } from '../adapters/SiteMenuAdapter';
import type { GuideNavigationAdapter } from '../adapters/GuideNavigationAdapter';
import type { ReferenceNavigationAdapter } from '../adapters/ReferenceNavigationAdapter';
import { WebCopyFeedback } from './WebCopyFeedback';
import { WebSiteMenu } from './WebSiteMenu';
import { WebGuideNavigation } from './WebGuideNavigation';
import { WebReferenceNavigation } from './WebReferenceNavigation';

export interface SiteAdapters {
  readonly copy: CopyFeedbackAdapter;
  readonly menu: SiteMenuAdapter;
  readonly guide: GuideNavigationAdapter;
  readonly reference: ReferenceNavigationAdapter;
  readonly attachSidebar: typeof attachSidebarResizeHandle;
  readonly attachBackToTop: typeof attachBackToTop;
}

type Attach = () => () => void;

function attachAll(bindings: readonly Attach[]): () => void {
  const releases: (() => void)[] = [];
  const detach = () => {
    while (releases.length) releases.pop()!();
  };
  try {
    for (const bind of bindings) releases.push(bind());
    return detach;
  } catch (error) {
    detach();
    throw error;
  }
}

/** Only instantiate defaults for the active page and for roles that were not supplied. */
export function createSiteBindings(overrides: Partial<SiteAdapters> = {}) {
  return {
    main: () => attachAll([
      () => (overrides.copy ?? new WebCopyFeedback()).attach(),
      () => (overrides.menu ?? new WebSiteMenu()).attach(),
    ]),
    docs: () => attachAll([
      ...Array.from(document.querySelectorAll<HTMLElement>('.searsuite-sidebar-resize-handle'),
        handle => () => (overrides.attachSidebar ?? attachSidebarResizeHandle).call(overrides, handle)),
      () => (overrides.guide ?? new WebGuideNavigation()).attach(),
    ]),
    reference: () => attachAll([() => (overrides.reference ?? new WebReferenceNavigation()).attach()]),
    backToTop: () => attachAll(Array.from(
      document.querySelectorAll<HTMLButtonElement>('[data-searsuite-component="BackToTop"]'),
      button => () => (overrides.attachBackToTop ?? attachBackToTop).call(overrides, button),
    )),
  };
}
