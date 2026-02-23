import { LifeCycleWatcher } from '@blocksuite/std';
import type { BlockModel } from '@blocksuite/store';
import { type CommentId } from './comment-provider';
export declare class BlockCommentManager extends LifeCycleWatcher {
    static key: string;
    private readonly _highlightedCommentId$;
    private readonly _disposables;
    private get _provider();
    isBlockCommentHighlighted(block: BlockModel<{
        comments?: Record<CommentId, boolean>;
    }>): boolean;
    mounted(): void;
    unmounted(): void;
    private readonly _handleAddComment;
    readonly handleDeleteAndResolve: (id: CommentId) => void;
    private readonly _handleHighlightComment;
}
//# sourceMappingURL=block-comment-manager.d.ts.map