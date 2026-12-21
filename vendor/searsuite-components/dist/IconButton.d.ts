import type { ButtonHTMLAttributes } from 'react';
import type { ButtonSize } from './Button.js';
export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    'aria-label': string;
    size?: ButtonSize;
}
export declare function IconButton({ size, className, type, ...props }: IconButtonProps): import("react").JSX.Element;
