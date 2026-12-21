export declare function EditableParagraph({ initialText, placeholder }: {
    initialText?: string;
    placeholder?: string;
}): import("react").JSX.Element;
export declare function EditableList({ items }: {
    items: readonly string[];
}): import("react").JSX.Element;
export declare function EditableTable({ label, rows }: {
    label: string;
    rows: readonly (readonly string[])[];
}): import("react").JSX.Element;
export declare function CoverImage({ src, alt }: {
    src: string;
    alt: string;
}): import("react").JSX.Element;
