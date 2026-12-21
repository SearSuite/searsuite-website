"use client";
import { jsx as _jsx } from "react/jsx-runtime";
export function Button({ variant = 'action', size, selected = false, className = '', type = 'button', ...props }) {
    const variantClass = {
        action: 'searsuite-action-button',
        primary: 'searsuite-primary-button',
        ghost: 'searsuite-ghost-button',
        feedback: 'searsuite-feedback-button',
        group: 'searsuite-group-heading',
    }[variant];
    return _jsx("button", { ...props, type: type, "data-searsuite-button-size": size, className: `${variantClass}${selected ? ' searsuite-selected' : ''}${className ? ` ${className}` : ''}` });
}
