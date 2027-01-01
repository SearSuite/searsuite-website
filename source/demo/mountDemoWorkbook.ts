import "reflect-metadata";
import { createEmptySheetDocumentState } from "@searsuite/sear-assembly-sheet-state";
import {
  WorkbookActiveSheetEditorObservation,
  type WorkbookEditor,
} from "@searsuite/sear-assembly-workbook-kernel";
import { createWorkbookEditor } from "@searsuite/sear-assembly-workbook";
import { WorkbookFormulaPlugin } from "@searsuite/sear-assembly-workbook-kernel";
import type { DemoWorkbookHost } from "./workbookHost";
import { createDemoWorkbook } from "./workbook";

declare global {
  interface Window {
    workbookEditor?: WorkbookEditor;
  }
}

export function mountDemoWorkbook(canvas: HTMLCanvasElement, { bottomBar, adapters }: DemoWorkbookHost): () => void {
  const editor = createWorkbookEditor({
    presentationPlugins: [bottomBar.createShortcutPlugin()],
    viewport: { width: canvas.clientWidth, height: canvas.clientHeight },
    documentState: createDemoWorkbook(),
    plugins: [WorkbookFormulaPlugin],
    adapters,
  });

  let disposed = false;
  let unsubscribe: (() => void) | undefined;
  function destroy() {
    if (disposed) return;
    disposed = true;
    if (window.workbookEditor === editor) delete window.workbookEditor;
    unsubscribe?.();
    try {
      bottomBar.destroy();
    } finally {
      editor.destroy();
    }
  }

  window.workbookEditor = editor;
  try {
    unsubscribe = editor.observations.subscribe(WorkbookActiveSheetEditorObservation, () => {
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
    return destroy;
  } catch (error) {
    destroy();
    throw error;
  }
}
