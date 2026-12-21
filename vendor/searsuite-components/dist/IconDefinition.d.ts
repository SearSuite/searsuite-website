export type IconShape = readonly [tag: 'path' | 'circle' | 'rect', attributes: Record<string, string>];
export interface IconDefinition {
    viewBox: string;
    shapes: readonly IconShape[];
}
