import { createSiteBindings } from './web/siteAdapters';

const detach = createSiteBindings().backToTop();
if (import.meta.hot) import.meta.hot.dispose(detach);
