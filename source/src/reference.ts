import { createSiteBindings } from './web/siteAdapters';

const detach = createSiteBindings().reference();
if (import.meta.hot) import.meta.hot.dispose(detach);
