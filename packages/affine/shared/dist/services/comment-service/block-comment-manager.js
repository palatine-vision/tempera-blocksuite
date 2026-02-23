import { DividerBlockModel } from '@blocksuite/affine-model';
import { DisposableGroup } from '@blocksuite/global/disposable';
import { BlockSelection, LifeCycleWatcher, TextSelection, } from '@blocksuite/std';
import { signal } from '@preact/signals-core';
import { getSelectedBlocksCommand } from '../../commands';
import { ImageSelection } from '../../selection';
import { matchModels } from '../../utils';
import { CommentProviderIdentifier } from './comment-provider';
import { findCommentedBlocks } from './utils';
export class BlockCommentManager extends LifeCycleWatcher {
    constructor() {
        super(...arguments);
        this._highlightedCommentId$ = signal(null);
        this._disposables = new DisposableGroup();
        this._handleAddComment = (id, selections) => {
            const blocksFromTextRange = selections
                .filter((s) => s.is(TextSelection))
                .map(s => {
                const [_, { selectedBlocks }] = this.std.command.exec(getSelectedBlocksCommand, {
                    textSelection: s,
                });
                if (!selectedBlocks)
                    return [];
                return selectedBlocks.map(b => b.model).filter(m => !m.text);
            });
            const needCommentBlocks = [
                ...blocksFromTextRange.flat(),
                ...selections
                    .filter(s => s instanceof BlockSelection || s instanceof ImageSelection)
                    .map(({ blockId }) => this.std.store.getModelById(blockId))
                    .filter((m) => m !== null && !matchModels(m, [DividerBlockModel])),
            ];
            if (needCommentBlocks.length === 0)
                return;
            this.std.store.withoutTransact(() => {
                needCommentBlocks.forEach(block => {
                    const comments = ('comments' in block.props &&
                        typeof block.props.comments === 'object' &&
                        block.props.comments !== null
                        ? block.props.comments
                        : {});
                    this.std.store.updateBlock(block, {
                        comments: { [id]: true, ...comments },
                    });
                });
            });
        };
        this.handleDeleteAndResolve = (id) => {
            const commentedBlocks = findCommentedBlocks(this.std.store, id);
            this.std.store.withoutTransact(() => {
                commentedBlocks.forEach(block => {
                    delete block.props.comments[id];
                });
            });
        };
        this._handleHighlightComment = (id) => {
            this._highlightedCommentId$.value = id;
        };
    }
    static { this.key = 'block-comment-manager'; }
    get _provider() {
        return this.std.getOptional(CommentProviderIdentifier);
    }
    isBlockCommentHighlighted(block) {
        const comments = block.props.comments;
        if (!comments)
            return false;
        return (this._highlightedCommentId$.value !== null &&
            Object.keys(comments).includes(this._highlightedCommentId$.value));
    }
    mounted() {
        const provider = this._provider;
        if (!provider)
            return;
        this._disposables.add(provider.onCommentAdded(this._handleAddComment));
        this._disposables.add(provider.onCommentDeleted(this.handleDeleteAndResolve));
        this._disposables.add(provider.onCommentResolved(this.handleDeleteAndResolve));
        this._disposables.add(provider.onCommentHighlighted(this._handleHighlightComment));
    }
    unmounted() {
        this._disposables.dispose();
    }
}
//# sourceMappingURL=block-comment-manager.js.map