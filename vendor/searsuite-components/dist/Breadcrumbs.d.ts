import type { NavLink } from './types.js';
export interface BreadcrumbsProps {
    inline?: boolean;
    items: NavLink[];
    current?: string;
    onToggleSidebar?: () => void;
    sidebarCollapsed?: boolean;
}
export declare function Breadcrumbs({ inline, items, current, onToggleSidebar, sidebarCollapsed }: BreadcrumbsProps): import("react").JSX.Element;
