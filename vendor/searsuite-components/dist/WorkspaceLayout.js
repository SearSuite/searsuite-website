"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Breadcrumbs } from './Breadcrumbs.js';
import { IconButton } from './IconButton.js';
import { UiIcon } from './UiIcon.js';
import { Header } from './Header.js';
import { Sidebar } from './Sidebar.js';
import { SidebarResizeHandle } from './SidebarResizeHandle.js';
import { SkipLink } from './SkipLink.js';
export function WorkspaceLayout({ brand, title, pages, currentHref, onSelect, action, sidebarAction, note, children }) {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    useEffect(() => setMobileOpen(false), [currentHref]);
    const current = pages.find(page => page.href === currentHref) ?? pages[0];
    if (!current)
        return null;
    const home = pages[0].href;
    const groups = [...new Set(pages.map(page => page.group))].map(label => ({
        label,
        links: pages.filter(page => page.group === label).map(page => ({ label: page.title, href: page.href })),
    }));
    const groupHome = pages.find(page => page.group === current.group).href;
    function navigate(event) {
        if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
            return;
        const href = event.target.closest('a')?.getAttribute('href');
        if (!href || !pages.some(page => page.href === href))
            return;
        event.preventDefault();
        setMobileOpen(false);
        onSelect(href);
    }
    return _jsxs("div", { className: 'searsuite searsuite-workspace' + (collapsed ? ' searsuite-collapsed' : ''), onClick: navigate, children: [_jsx(SkipLink, { href: "#workspace-main" }), _jsx(Header, { brand: brand, brandHref: home, navigation: action, leading: _jsx(IconButton, { className: "searsuite-menu-button", "aria-label": "Open navigation", "aria-expanded": mobileOpen, onClick: () => setMobileOpen(true), children: _jsx(UiIcon, { name: "menu", size: 21, "aria-hidden": "true" }) }) }), _jsxs("div", { className: "searsuite-shell searsuite-resizable-shell", children: [_jsx(Sidebar, { title: title, titleAction: sidebarAction, ariaLabel: title, groups: groups, currentHref: current.href, footer: _jsx(IconButton, { className: "searsuite-workspace-toggle", "aria-expanded": !collapsed, "aria-label": collapsed ? 'Expand sidebar' : 'Collapse sidebar', onClick: () => setCollapsed(value => !value), children: _jsx(UiIcon, { name: collapsed ? 'panelLeftOpen' : 'panelLeftClose', size: 18, "aria-hidden": "true" }) }), open: mobileOpen, onClose: () => setMobileOpen(false) }), !collapsed && _jsx(SidebarResizeHandle, {}), _jsx("main", { id: "workspace-main", className: "searsuite-main", children: _jsxs("div", { className: "searsuite-article-layout", children: [_jsxs("div", { className: "searsuite-workspace-pages", children: [_jsx(Breadcrumbs, { inline: true, items: [{ label: title, href: home }, { label: current.group, href: groupHome }] }), pages.map(page => _jsx("div", { hidden: page.href !== current.href, children: page.content }, page.href))] }), note] }) })] }), mobileOpen && _jsx("button", { className: "searsuite-mobile-scrim", type: "button", "aria-label": "Close navigation", onClick: () => setMobileOpen(false) }), children] });
}
