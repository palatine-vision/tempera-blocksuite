import { ViewExtensionProvider, } from '@blocksuite/affine-ext-loader';
import { effects } from './effects';
import { GroupElementRendererExtension } from './element-renderer';
import { GroupElementView, GroupInteraction } from './element-view';
import { GroupInteractionExtension } from './interaction-ext';
import { groupToolbarExtension } from './toolbar/config';
export class GroupViewExtension extends ViewExtensionProvider {
    constructor() {
        super(...arguments);
        this.name = 'affine-group-gfx';
    }
    effect() {
        super.effect();
        effects();
    }
    setup(context) {
        super.setup(context);
        context.register(GroupElementRendererExtension);
        context.register(GroupElementView);
        if (this.isEdgeless(context.scope)) {
            context.register(groupToolbarExtension);
            context.register(GroupInteraction);
            context.register(GroupInteractionExtension);
        }
    }
}
//# sourceMappingURL=view.js.map