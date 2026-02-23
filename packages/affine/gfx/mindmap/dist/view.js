import { ViewExtensionProvider, } from '@blocksuite/affine-ext-loader';
import { effects } from './effects';
// import { MindmapElementRendererExtension } from './element-renderer';
// import { MindMapIndicatorOverlay } from './indicator-overlay';
// import { MindMapDragExtension } from './interactivity';
import { 
// mindmapToolbarExtension,
shapeMindmapToolbarExtension, } from './toolbar/config';
// import { mindMapSeniorTool } from './toolbar/senior-tool';
// import { MindMapInteraction, MindMapView } from './view/view';
export class MindmapViewExtension extends ViewExtensionProvider {
    constructor() {
        super(...arguments);
        this.name = 'affine-mindmap-gfx';
    }
    effect() {
        super.effect();
        effects();
    }
    setup(context) {
        super.setup(context);
        // context.register(MindmapElementRendererExtension);
        // context.register(mindMapSeniorTool);
        // context.register(mindmapToolbarExtension);
        context.register(shapeMindmapToolbarExtension);
        // context.register(MindMapView);
        // context.register(MindMapDragExtension);
        // context.register(MindMapIndicatorOverlay);
        // context.register(MindMapInteraction);
    }
}
//# sourceMappingURL=view.js.map