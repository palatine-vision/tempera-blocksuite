import { SeniorToolExtension } from '@blocksuite/affine-widget-edgeless-toolbar';
import { html } from 'lit';
export const penSeniorTool = SeniorToolExtension('pen', ({ block }) => {
    return {
        name: 'Pen',
        content: html `<edgeless-pen-tool-button .edgeless=${block}></edgeless-pen-tool-button>`,
    };
});
export const eraserSeniorTool = SeniorToolExtension('eraser', ({ block }) => {
    return {
        name: 'Eraser',
        content: html `<edgeless-eraser-tool-button .edgeless=${block}></edgeless-eraser-tool-button>`,
    };
});
//# sourceMappingURL=senior-tool.js.map