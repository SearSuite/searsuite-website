"use client";
import { jsx as _jsx } from "react/jsx-runtime";
export function IconButton({ size, className = '', type = 'button', ...props }) {
    return _jsx("button", { ...props, type: type, "data-searsuite-button-size": size, className: `searsuite-icon-button${className ? ` ${className}` : ''}` });
}
