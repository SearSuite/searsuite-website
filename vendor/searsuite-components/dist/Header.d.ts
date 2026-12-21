import type { ReactNode } from 'react';
export interface HeaderProps {
    brand?: ReactNode;
    brandHref?: string;
    brandMark?: ReactNode;
    searchLabel?: string;
    onSearch?: () => void;
    onMenu?: () => void;
    menuExpanded?: boolean;
    leading?: ReactNode;
    navigation?: ReactNode;
}
export declare function Header({ brand, brandHref, brandMark, searchLabel, onSearch, onMenu, menuExpanded, leading, navigation, }: HeaderProps): import("react").JSX.Element;
