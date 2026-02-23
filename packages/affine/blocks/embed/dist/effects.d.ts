import { EmbedHtmlBlockComponent } from './embed-html-block';
import { EmbedHtmlFullscreenToolbar } from './embed-html-block/components/fullscreen-toolbar';
import { EmbedEdgelessHtmlBlockComponent } from './embed-html-block/embed-edgeless-html-block';
import { EmbedIframeErrorCard } from './embed-iframe-block/components/embed-iframe-error-card';
import { EmbedIframeIdleCard } from './embed-iframe-block/components/embed-iframe-idle-card';
import { EmbedIframeLinkEditPopup } from './embed-iframe-block/components/embed-iframe-link-edit-popup';
import { EmbedIframeLinkInputPopup } from './embed-iframe-block/components/embed-iframe-link-input-popup';
import { EmbedIframeLoadingCard } from './embed-iframe-block/components/embed-iframe-loading-card';
import { EmbedIframeBlockComponent } from './embed-iframe-block/embed-iframe-block';
export declare function effects(): void;
declare global {
    interface HTMLElementTagNameMap {
        'affine-embed-html-block': EmbedHtmlBlockComponent;
        'affine-embed-edgeless-html-block': EmbedEdgelessHtmlBlockComponent;
        'embed-html-fullscreen-toolbar': EmbedHtmlFullscreenToolbar;
        'affine-embed-iframe-block': EmbedIframeBlockComponent;
        'embed-iframe-link-input-popup': EmbedIframeLinkInputPopup;
        'embed-iframe-loading-card': EmbedIframeLoadingCard;
        'embed-iframe-error-card': EmbedIframeErrorCard;
        'embed-iframe-idle-card': EmbedIframeIdleCard;
        'embed-iframe-link-edit-popup': EmbedIframeLinkEditPopup;
    }
}
//# sourceMappingURL=effects.d.ts.map