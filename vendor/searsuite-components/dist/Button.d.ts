import type { ButtonHTMLAttributes } from 'react';
export type ButtonSize = 'small' | 'medium' | 'large';
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'action' | 'primary' | 'ghost' | 'feedback' | 'group';
    selected?: boolean;
    size?: ButtonSize;
}
export declare function Button({ variant, size, selected, className, type, ...props }: ButtonProps): import("react").JSX.Element;
