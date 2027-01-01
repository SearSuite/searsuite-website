import assert from 'node:assert/strict';
import test from 'node:test';
import { loadConfigFromFile, runnerImport } from 'vite';

test('site attachments keep their provider and release each node once', async (t) => {
  const { module: { createSiteBindings } } = await runnerImport('./source/src/web/siteAdapters.ts');
  const changes = [];
  class Attachments {
    #listen(node) {
      changes.push(node);
      return () => changes.push(-node);
    }
    attachSidebar(node) { return this.#listen(node); }
    attachBackToTop(node) { return this.#listen(node); }
    guide = { attach: () => this.#listen(3) };
    get menu() { assert.fail('menu should stay lazy'); }
  }
  globalThis.document = { querySelectorAll: selector => selector.includes('sidebar') ? [1, 2] : [4] };
  t.after(() => { delete globalThis.document; });
  const bindings = createSiteBindings(new Attachments());
  const detach = bindings.docs();
  const release = bindings.backToTop();
  detach();
  release();
  detach();
  release();
  assert.deepEqual(changes, [1, 2, 3, 4, -3, -2, -1, -4]);
});

test('fully supplied demo host reads the adapters once and leaves platform fallback cold', async () => {
  const { config } = await loadConfigFromFile({ command: 'serve', mode: 'test' }, 'vite.config.ts');
  const { module: { createWorkbookHost } } = await runnerImport('./source/demo/workbookHost.ts', { resolve: config.resolve });
  const adapters = { get platformInstance() { assert.fail('no default bottom bar requested'); } };
  const bottomBar = {};
  let calls = 0;
  const host = createWorkbookHost({}, {
    get adapters() { calls++; return adapters; },
    get platform() { assert.fail('unused fallback platform'); },
    bottomBar,
  });
  assert.equal(host.adapters, adapters);
  assert.equal(host.bottomBar, bottomBar);
  assert.equal(calls, 1);
  const demo = createWorkbookHost({}, { platform: {}, bottomBar });
  assert.throws(() => demo.adapters.createRenderContexts(), /platform adapter is required/);
});
