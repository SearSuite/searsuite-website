import { type ReactNode } from 'react';
import { type ButtonSize } from './Button.js';
export declare function TextField({ label, name, required, maxLength }: {
    label: string;
    name: string;
    required?: boolean;
    maxLength?: number;
}): import("react").JSX.Element;
export { Select as SelectField } from './Select.js';
export interface FormDialogProps {
    title: string;
    submitLabel: string;
    cancelLabel?: string;
    buttonSize?: ButtonSize;
    children: ReactNode;
    onSubmit: (data: FormData) => void;
    onClose: () => void;
}
export declare function ActionForm({ title, submitLabel, cancelLabel, children, onSubmit, onClose, headingId, buttonSize }: FormDialogProps & {
    headingId?: string;
}): import("react").JSX.Element;
export declare function FormDialog(props: FormDialogProps): import("react").JSX.Element;
