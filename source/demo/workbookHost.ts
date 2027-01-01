import type { Platform } from "@searsuite/sear-foundation-platform";
import type { SheetEditorAdapters } from "@searsuite/sear-assembly-setup";
import { WebSocketTransport, createWebEditorAdapters, createWebRenderContext, createWebSheetRenderContexts } from "@searsuite/sear-browser-adapters";
import { createWebBottomBar, type WorkbookBottomBarAdapter, type WebBottomBarMountOptions } from "@searsuite/sear-plugin-web-sheet-tabbar";
import { WebSheetAdapterDefaults } from "@searsuite/sear-plugin-web-toolbar";

export interface DemoWorkbookHost {
  readonly bottomBar: WorkbookBottomBarAdapter<HTMLElement, WebBottomBarMountOptions>;
  readonly adapters: SheetEditorAdapters;
}

export function createWorkbookHost(canvas: HTMLCanvasElement, overrides: Partial<DemoWorkbookHost> & { platform?: Platform } = {}): DemoWorkbookHost {
  const supplied = overrides.adapters;
  if (supplied) {
    return {
      adapters: supplied,
      bottomBar: overrides.bottomBar ?? createWebBottomBar(overrides.platform ?? "active-sheet"),
    };
  }
  const selectedPlatform = overrides.platform;
  const adapters: SheetEditorAdapters = {
    ...WebSheetAdapterDefaults,
    ...createWebEditorAdapters(canvas, selectedPlatform ? { platform: selectedPlatform } : undefined),
    createRenderContexts: editorPlatform =>
      createWebSheetRenderContexts(() => createWebRenderContext(canvas, "canvas", editorPlatform)),
    collabTransport: WebSocketTransport,
  };
  return { bottomBar: overrides.bottomBar ?? createWebBottomBar(selectedPlatform ?? "active-sheet"), adapters };
}
