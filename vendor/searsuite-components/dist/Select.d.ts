export interface SelectProps {
    label: string;
    name: string;
    options: readonly string[];
}
export declare function Select({ label, name, options }: SelectProps): import("react").JSX.Element;
