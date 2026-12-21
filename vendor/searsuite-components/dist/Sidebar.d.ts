import type { ReactNode } from 'react';
import type { NavGroup, NavLink } from './types.js';
export interface SidebarProps {
    title: string;
    titleAction?: ReactNode;
    footer?: ReactNode;
    groups?: NavGroup[];
    links?: NavLink[];
    currentHref?: string;
    ariaLabel?: string;
    open?: boolean;
    onClose?: () => void;
    onNavigate?: () => void;
}
export declare function Sidebar({ title, titleAction, footer, groups, links, currentHref, ariaLabel, open, onClose, onNavigate }: SidebarProps): import("react").JSX.Element;
