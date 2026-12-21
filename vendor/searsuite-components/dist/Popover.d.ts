import { type ReactNode } from 'react';
export interface PopoverProps {
    label: string;
    trigger: (props: {
        id: string;
        'aria-haspopup': 'dialog';
        'aria-expanded': boolean;
        'aria-controls': string;
        popoverTarget: string;
    }) => ReactNode;
    children: (close: () => void) => ReactNode;
}
export declare function Popover({ label, trigger, children }: PopoverProps): import("react").JSX.Element;
