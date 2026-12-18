import "reflect-metadata";
import { createSheetEditor } from "@searsuite/sear-assembly-setup";
import { createEmptySheetDocumentState } from "@searsuite/sear-assembly-sheet-state";
import {
  WorkbookActiveSheetEditorObservation,
  type WorkbookEditor,
} from "@searsuite/sear-assembly-workbook-kernel";
import { createWorkbookEditor } from "@searsuite/sear-assembly-workbook";
import { WorkbookFormulaPlugin } from "@searsuite/sear-assembly-workbook-kernel";
import { BrowserPlatform, WebCanvasRenderContext, WebSocketTransport, createWebEditorAdapters, createWebSheetRenderContexts } from "@searsuite/sear-browser-adapters";
import { SearWebBottomBar } from "@searsuite/sear-plugin-web-sheet-tabbar";
import { WebSheetAdapterDefaults } from "@searsuite/sear-plugin-web-toolbar";
import { createSheetEmbeddedSearCoreEditor } from "@searsuite/sear-assembly-sheet-doc";
import { createDemoWorkbook } from "./workbook";

declare global {
  interface Window {
    workbookEditor?: WorkbookEditor;
  }
}

const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const bottomBar = new SearWebBottomBar(new BrowserPlatform());

const editor = createWorkbookEditor({
  viewport: { width: canvas.clientWidth, height: canvas.clientHeight },
  documentState: createDemoWorkbook(),
  plugins: [WorkbookFormulaPlugin],
  sheetEditorFactory: ({ configuration }) =>
    createSheetEditor({
      ...configuration,
      embeddedEditor: createSheetEmbeddedSearCoreEditor(),
    }),
  adapters: {
    ...WebSheetAdapterDefaults,
    ...createWebEditorAdapters(canvas),
    createRenderContexts: () => createWebSheetRenderContexts(() => new WebCanvasRenderContext(canvas, false, new BrowserPlatform())),
    collabTransport: WebSocketTransport,
  },
});

window.workbookEditor = editor;
editor.observations.subscribe(WorkbookActiveSheetEditorObservation, () => {
  const bottomBarContainer = document.getElementById("bottom-bar-container");
  if (bottomBarContainer) {
    bottomBar.mount(bottomBarContainer, {
      workbook: {
        editor,
        createSheetState: () => createEmptySheetDocumentState(120, 26),
      },
      statusText: "",
    });
  }
});

export function destroy(): void {
  bottomBar.destroy();
  editor.destroy();
  delete window.workbookEditor;
}
