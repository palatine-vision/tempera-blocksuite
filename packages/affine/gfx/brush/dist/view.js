import { ViewExtensionProvider, } from '@blocksuite/affine-ext-loader';
import { BrushTool } from './brush-tool';
import { effects } from './effects';
import { BrushElementRendererExtension } from './element-renderer';
import { EraserTool } from './eraser-tool';
import { HighlighterTool } from './highlighter-tool';
import { brushToolbarExtension, highlighterToolbarExtension, } from './toolbar/configs';
import { eraserSeniorTool, penSeniorTool } from './toolbar/senior-tool';
export class BrushViewExtension extends ViewExtensionProvider {
    constructor() {
        super(...arguments);
        this.name = 'affine-brush-gfx';
    }
    effect() {
        super.effect();
        effects();
    }
    setup(context) {
        super.setup(context);
        context.register(BrushTool);
        context.register(EraserTool);
        context.register(HighlighterTool);
        context.register(BrushElementRendererExtension);
        context.register(brushToolbarExtension);
        context.register(highlighterToolbarExtension);
        context.register(penSeniorTool);
        context.register(eraserSeniorTool);
    }
}
//# sourceMappingURL=view.js.map