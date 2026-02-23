import { ViewExtensionProvider, } from '@blocksuite/affine-ext-loader';
import { effects } from './effects';
import { EdgelessClipboardEmbedHtmlConfig, EmbedHtmlViewExtensions, } from './embed-html-block';
import { EmbedEdgelessHtmlBlockInteraction } from './embed-html-block/embed-edgeless-html-block';
import { EdgelessClipboardEmbedIframeConfig, EmbedIframeViewExtensions, } from './embed-iframe-block';
import { EmbedIframeInteraction } from './embed-iframe-block/embed-edgeless-iframe-block';
export class EmbedViewExtension extends ViewExtensionProvider {
    constructor() {
        super(...arguments);
        this.name = 'affine-embed-block';
    }
    effect() {
        super.effect();
        effects();
    }
    setup(context) {
        super.setup(context);
        context.register(EmbedHtmlViewExtensions);
        context.register(EmbedIframeViewExtensions);
        const isEdgeless = this.isEdgeless(context.scope);
        if (isEdgeless) {
            context.register([
                EdgelessClipboardEmbedHtmlConfig,
                EdgelessClipboardEmbedIframeConfig,
                EmbedEdgelessHtmlBlockInteraction,
                EmbedIframeInteraction,
            ]);
        }
    }
}
//# sourceMappingURL=view.js.map