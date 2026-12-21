"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from 'react';
export function Popover({ label, trigger, children }) {
    const panelId = useId();
    const triggerId = panelId + '-trigger';
    const panelRef = useRef(null);
    const [open, setOpen] = useState(false);
    const [session, setSession] = useState(0);
    useEffect(() => {
        const panel = panelRef.current;
        const anchor = document.getElementById(triggerId);
        function position() {
            const gap = 6;
            const inset = 8;
            const rect = anchor.getBoundingClientRect();
            const width = document.documentElement.clientWidth;
            const height = document.documentElement.clientHeight;
            const x = Math.max(inset, Math.min(rect.left, width - panel.offsetWidth - inset));
            const above = rect.top - gap - panel.offsetHeight;
            const below = rect.bottom + gap;
            const y = below + panel.offsetHeight > height - inset && above >= inset ? above : below;
            panel.style.left = x + 'px';
            panel.style.top = Math.max(inset, Math.min(y, height - panel.offsetHeight - inset)) + 'px';
            panel.style.visibility = 'visible';
        }
        function sync() {
            const visible = panel.matches(':popover-open');
            setOpen(visible);
            if (visible) {
                position();
                panel.querySelector('input, select, textarea, button, [tabindex="0"]')?.focus({ preventScroll: true });
                window.addEventListener('scroll', position, true);
                window.addEventListener('resize', position);
            }
            else {
                setSession(value => value + 1);
                window.removeEventListener('scroll', position, true);
                window.removeEventListener('resize', position);
            }
        }
        function clearPlacement() {
            panel.style.removeProperty('visibility');
        }
        panel.addEventListener('beforetoggle', clearPlacement);
        panel.addEventListener('toggle', sync);
        return () => {
            panel.removeEventListener('beforetoggle', clearPlacement);
            panel.removeEventListener('toggle', sync);
            window.removeEventListener('scroll', position, true);
            window.removeEventListener('resize', position);
        };
    }, [triggerId]);
    return _jsxs(_Fragment, { children: [trigger({ id: triggerId, 'aria-haspopup': 'dialog', 'aria-controls': panelId, 'aria-expanded': open,
                popoverTarget: panelId,
            }), _jsx("div", { id: panelId, ref: panelRef, popover: "auto", role: "dialog", "aria-label": label, className: "searsuite-popover", children: _jsx("div", { children: children(() => {
                        panelRef.current?.hidePopover();
                        document.getElementById(triggerId)?.focus({ preventScroll: true });
                    }) }, session) })] });
}
