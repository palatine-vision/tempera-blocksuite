import type { ColorEvent } from '@blocksuite/affine-shared/utils';
import { LitElement } from 'lit';
declare const EdgelessColorPickerMenu_base: typeof LitElement & import("@blocksuite/global/utils").Constructor<import("@blocksuite/affine-widget-edgeless-toolbar").EdgelessToolbarToolClass>;
export declare class EdgelessColorPickerMenu extends EdgelessColorPickerMenu_base {
    static styles: import("lit").CSSResult;
    type: never[];
    accessor color: string;
    accessor onPick: (e: ColorEvent) => void;
    private _handleColorSelect;
    render(): import("lit-html").TemplateResult<1>;
}
export {};
//# sourceMappingURL=color-picker-menu.d.ts.map