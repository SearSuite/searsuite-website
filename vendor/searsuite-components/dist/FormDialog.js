"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef } from 'react';
import { Button } from './Button.js';
export function TextField({ label, name, required, maxLength }) {
    return _jsxs("label", { className: "searsuite-form-field", children: [label, _jsx("input", { name: name, required: required, pattern: required ? '.*\\S.*' : undefined, maxLength: maxLength, autoComplete: "off" })] });
}
export { Select as SelectField } from './Select.js';
export function ActionForm({ title, submitLabel, cancelLabel = 'Cancel', children, onSubmit, onClose, headingId, buttonSize = 'medium' }) {
    return _jsxs("form", { onSubmit: event => {
            event.preventDefault();
            onSubmit(new FormData(event.currentTarget));
        }, children: [_jsx("h2", { id: headingId, children: title }), children, _jsxs("div", { className: "searsuite-dialog-actions", children: [_jsx(Button, { size: buttonSize, variant: "ghost", onClick: onClose, children: cancelLabel }), _jsx(Button, { size: buttonSize, variant: "primary", type: "submit", children: submitLabel })] })] });
}
export function FormDialog(props) {
    const titleId = useId();
    const dialog = useRef(null);
    useEffect(() => {
        const element = dialog.current;
        element.showModal();
        return () => element.close();
    }, []);
    return _jsx("dialog", { className: "searsuite-form-dialog", ref: dialog, "aria-labelledby": titleId, onCancel: props.onClose, children: _jsx(ActionForm, { ...props, headingId: titleId }) });
}
