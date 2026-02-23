import type { Color, ColorScheme, Palette } from '@blocksuite/affine-model';
import { LitElement, type PropertyValues } from 'lit';
/**
 * Maps color palette key to SVG icon index (0-9)
 * This ensures each color uses its corresponding SVG icon
 */
export declare function getIconIndexForColor(paletteKey: string, index: number): number;
export declare class EdgelessColorButton extends LitElement {
    static styles: import("lit").CSSResult;
    get preprocessColor(): string;
    render(): import("lit-html").TemplateResult<1>;
    accessor active: boolean;
    accessor color: Color;
    accessor hollowCircle: boolean;
    accessor label: string | undefined;
    accessor theme: ColorScheme;
    accessor iconIndex: number | undefined;
}
export declare class EdgelessColorPanel extends LitElement {
    static styles: import("lit").CSSResult;
    select(palette: Palette): void;
    get resolvedValue(): string | null;
    willUpdate(changedProperties: PropertyValues<this>): void;
    render(): import("lit-html").TemplateResult<1>;
    accessor hasTransparent: boolean;
    accessor hollowCircle: boolean;
    accessor palettes: readonly Palette[];
    accessor theme: ColorScheme;
    accessor value: Color | null;
    accessor columns: number | undefined;
}
export declare class EdgelessTextColorIcon extends LitElement {
    static styles: import("lit").CSSResult;
    get preprocessColor(): string;
    get iconIndex(): number;
    render(): import("lit-html/directive.js").DirectiveResult<typeof import("lit-html/directives/unsafe-html.js").UnsafeHTMLDirective>;
    accessor color: string;
    accessor _iconIndex: number | undefined;
    accessor palettes: readonly Palette[] | undefined;
    accessor theme: ColorScheme | undefined;
}
//# sourceMappingURL=color-panel.d.ts.map