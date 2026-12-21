"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { BreadcrumbItem } from './BreadcrumbItem.js';
import { IconButton } from './IconButton.js';
import { UiIcon } from './UiIcon.js';
export function Breadcrumbs({ inline = false, items, current, onToggleSidebar, sidebarCollapsed = false }) {
    const trail = (_jsxs(_Fragment, { children: [onToggleSidebar && (_jsx(IconButton, { className: "searsuite-sidebar-toggle", onClick: onToggleSidebar, "aria-label": sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar', title: sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar', children: _jsx(UiIcon, { name: sidebarCollapsed ? 'panelLeftOpen' : 'panelLeftClose', size: 18 }) })), _jsxs("nav", { className: "searsuite-breadcrumbs", "aria-label": "Breadcrumb", children: [items.map((item, index) => _jsx(BreadcrumbItem, { item: item, separator: Boolean(current) || index < items.length - 1 }, `${item.href}-${item.label}`)), current && _jsx("span", { className: "searsuite-crumb-current", "aria-current": "page", children: current })] })] }));
    if (inline)
        return _jsx("div", { className: "searsuite-inline-breadcrumbs", children: trail });
    return _jsx("div", { className: "searsuite-subbar", children: _jsx("div", { className: "searsuite-subbar-inner", children: trail }) });
}
