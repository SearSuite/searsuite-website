import type { NavLink } from './types.js';
export interface BreadcrumbItemProps {
    item: NavLink;
    separator?: boolean;
}
export declare function BreadcrumbItem({ item, separator }: BreadcrumbItemProps): import("react").JSX.Element;
