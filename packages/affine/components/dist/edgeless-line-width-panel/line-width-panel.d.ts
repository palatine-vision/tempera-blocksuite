import { LitElement, type PropertyValues } from 'lit';
declare const EdgelessLineWidthPanel_base: typeof LitElement & import("@blocksuite/global/utils").Constructor<import("@blocksuite/global/lit").DisposableClass>;
export declare class EdgelessLineWidthPanel extends EdgelessLineWidthPanel_base {
    static styles: import("lit").CSSResult;
    private _onSelect;
    willUpdate(changedProperties: PropertyValues<this>): void;
    render(): import("lit-html").TemplateResult<1>;
    accessor disabled: boolean;
    accessor hasTooltip: boolean;
    accessor horizontal: boolean;
    accessor lineWidths: number[];
    accessor selectedSize: number;
    accessor config: Partial<{
        height?: string;
        width?: string;
    }>;
}
declare global {
    interface HTMLElementTagNameMap {
        'edgeless-line-width-panel': EdgelessLineWidthPanel;
    }
}
export {};
//# sourceMappingURL=line-width-panel.d.ts.map