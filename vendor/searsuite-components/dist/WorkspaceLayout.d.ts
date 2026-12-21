import { type ReactNode } from 'react';
export interface WorkspacePage {
    href: string;
    title: string;
    group: string;
    content: ReactNode;
}
export interface WorkspaceLayoutProps {
    brand: string;
    title: string;
    pages: WorkspacePage[];
    currentHref: string;
    onSelect: (href: string) => void;
    action?: ReactNode;
    sidebarAction?: ReactNode;
    note?: ReactNode;
    children?: ReactNode;
}
export declare function WorkspaceLayout({ brand, title, pages, currentHref, onSelect, action, sidebarAction, note, children }: WorkspaceLayoutProps): import("react").JSX.Element | null;
