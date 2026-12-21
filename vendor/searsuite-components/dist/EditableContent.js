"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const editable = { contentEditable: 'plaintext-only', suppressContentEditableWarning: true };
export function EditableParagraph({ initialText, placeholder }) {
    return _jsx("p", { className: "searsuite-editable", ...editable, "data-placeholder": placeholder, children: initialText });
}
export function EditableList({ items }) {
    return _jsx("ul", { children: items.map((text, index) => _jsx("li", { className: "searsuite-editable", ...editable, children: text }, index)) });
}
export function EditableTable({ label, rows }) {
    return _jsxs("table", { className: "searsuite-editable-table", "aria-label": label, children: [_jsx("thead", { children: _jsx("tr", { children: rows[0]?.map((value, column) => _jsx("th", { scope: "col", className: "searsuite-editable", ...editable, children: value }, column)) }) }), _jsx("tbody", { children: rows.slice(1).map((cells, row) => _jsx("tr", { children: cells.map((value, column) => _jsx("td", { className: "searsuite-editable", ...editable, children: value }, column)) }, row)) })] });
}
export function CoverImage({ src, alt }) {
    return _jsx("figure", { className: "searsuite-cover-image", children: _jsx("img", { src: src, alt: alt }) });
}
