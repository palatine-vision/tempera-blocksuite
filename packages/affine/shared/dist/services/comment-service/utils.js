import { CommentIcon } from '@blocksuite/icons/lit';
import { BlockSelection } from '@blocksuite/std';
import { CommentProviderIdentifier } from './comment-provider';
export function findAllCommentedBlocks(store) {
    return store.getAllModels().filter((block) => {
        return ('comments' in block.props &&
            typeof block.props.comments === 'object' &&
            block.props.comments !== null);
    });
}
export function findCommentedBlocks(store, commentId) {
    return findAllCommentedBlocks(store).filter(block => {
        return block.props.comments[commentId];
    });
}
export const blockCommentToolbarButton = {
    tooltip: 'Comment',
    when: ({ std }) => !!std.getOptional(CommentProviderIdentifier),
    icon: CommentIcon(),
    run: ctx => {
        const commentProvider = ctx.std.getOptional(CommentProviderIdentifier);
        if (!commentProvider)
            return;
        const selections = ctx.selection.value;
        const model = ctx.getCurrentModel();
        if (selections.length > 1) {
            commentProvider.addComment(selections);
        }
        else if (model) {
            commentProvider.addComment([
                new BlockSelection({
                    blockId: model.id,
                }),
            ]);
        }
        else if (selections.length === 1) {
            commentProvider.addComment(selections);
        }
        else {
            return;
        }
    },
};
//# sourceMappingURL=utils.js.map