import { CaptionedBlockComponent } from '@blocksuite/affine-components/caption';
import { type CalloutBlockModel } from '@blocksuite/affine-model';
import type { BlockComponent } from '@blocksuite/std';
export declare class CalloutBlockComponent extends CaptionedBlockComponent<CalloutBlockModel> {
    static styles: import("lit").CSSResult;
    private _emojiMenuAbortController;
    private readonly _toggleEmojiMenu;
    get attributeRenderer(): import("@blocksuite/std/inline").AttributeRenderer<import("@blocksuite/affine-shared/types").AffineTextAttributes>;
    get attributesSchema(): import("zod").ZodType<any, import("zod").ZodTypeDef, any>;
    get embedChecker(): (delta: import("@blocksuite/store").DeltaInsert<import("@blocksuite/affine-shared/types").AffineTextAttributes>) => boolean;
    get inlineManager(): import("@blocksuite/std/inline").InlineManager<import("@blocksuite/affine-shared/types").AffineTextAttributes>;
    private accessor _emojiButton;
    get topContenteditableElement(): BlockComponent<import("@blocksuite/store").BlockModel<object>, import("@blocksuite/std").BlockService, string> | null;
    renderBlock(): import("lit-html").TemplateResult<1>;
}
//# sourceMappingURL=callout-block.d.ts.map