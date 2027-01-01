import "reflect-metadata";
import { createWorkbookHost } from "./workbookHost";
import { mountDemoWorkbook } from "./mountDemoWorkbook";

const canvas = document.getElementById("canvas") as HTMLCanvasElement;
export const destroy = mountDemoWorkbook(canvas, createWorkbookHost(canvas));
if (import.meta.hot) import.meta.hot.dispose(destroy);
