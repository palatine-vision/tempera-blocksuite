import { EditPropsStore } from '@blocksuite/affine-shared/services';
import { LitElement } from 'lit';
import { BrushTool } from '../../../brush-tool';
import { HighlighterTool } from '../../../highlighter-tool';
declare const EdgelessPenWithColorButton_base: typeof LitElement & import("@blocksuite/global/utils").Constructor<import("@blocksuite/affine-widget-edgeless-toolbar").EdgelessToolbarToolClass>;
export declare class EdgelessPenWithColorButton extends EdgelessPenWithColorButton_base {
    static styles: import("lit").CSSResult;
    get themeProvider(): import("@blocksuite/affine-shared/services").ThemeService;
    get settings(): EditPropsStore;
    private readonly colors$;
    private readonly color$;
    private readonly pen$;
    enableActiveBackground: boolean;
    type: (typeof BrushTool | typeof HighlighterTool)[];
    firstUpdated(): void;
    private _togglePenMenu;
    accessor _colorPickerOpen: boolean;
    private _toggleColorPicker;
    private _handleColorPick;
    render(): import("lit-html").TemplateResult<1>;
}
export {};
//# sourceMappingURL=pen-with-color-button.d.ts.map