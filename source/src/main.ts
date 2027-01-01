import { createSiteBindings } from './web/siteAdapters';

const detach = createSiteBindings().main();
if (import.meta.hot) import.meta.hot.dispose(detach);
