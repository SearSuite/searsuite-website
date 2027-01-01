import { createSiteBindings } from './web/siteAdapters';

const detach = createSiteBindings().docs();
if (import.meta.hot) import.meta.hot.dispose(detach);
