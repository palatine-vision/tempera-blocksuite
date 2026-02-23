import { StoreExtensionProvider, } from '@blocksuite/affine-ext-loader';
import { EmbedHtmlBlockSchemaExtension, EmbedIframeBlockSchemaExtension, EmbedLinkedDocBlockSchemaExtension, EmbedSyncedDocBlockSchemaExtension, } from '@blocksuite/affine-model';
import { EmbedIframeService } from '@blocksuite/affine-shared/services';
import { EmbedIframeConfigExtensions } from './embed-iframe-block';
import { EmbedIframeBlockAdapterExtensions } from './embed-iframe-block/adapters';
export class EmbedStoreExtension extends StoreExtensionProvider {
    constructor() {
        super(...arguments);
        this.name = 'affine-embed-block';
    }
    setup(context) {
        super.setup(context);
        context.register([
            EmbedSyncedDocBlockSchemaExtension,
            EmbedLinkedDocBlockSchemaExtension,
            EmbedHtmlBlockSchemaExtension,
            EmbedIframeBlockSchemaExtension,
        ]);
        context.register(EmbedIframeBlockAdapterExtensions);
        context.register(EmbedIframeConfigExtensions);
        context.register(EmbedIframeService);
    }
}
//# sourceMappingURL=store.js.map