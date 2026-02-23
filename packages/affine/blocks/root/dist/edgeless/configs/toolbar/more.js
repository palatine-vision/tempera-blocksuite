import { AttachmentBlockComponent } from '@blocksuite/affine-block-attachment';
import { BookmarkBlockComponent } from '@blocksuite/affine-block-bookmark';
import { isExternalEmbedBlockComponent,
// promptDocTitle,
 } from '@blocksuite/affine-block-embed';
import { EdgelessFrameManagerIdentifier } from '@blocksuite/affine-block-frame';
import { ImageBlockComponent } from '@blocksuite/affine-block-image';
import { 
// EdgelessCRUDIdentifier,
getSurfaceComponent, } from '@blocksuite/affine-block-surface';
import { createGroupFromSelectedCommand } from '@blocksuite/affine-gfx-group';
import { AttachmentBlockModel, BookmarkBlockModel, 
// EmbedSyncedDocBlockSchema,
FrameBlockModel, ImageBlockModel, isExternalEmbedModel,
// NoteBlockModel,
// ParagraphBlockModel,
 } from '@blocksuite/affine-model';
import { Bound } from '@blocksuite/global/gfx';
import { ArrowDownBigBottomIcon, ArrowDownBigIcon, ArrowUpBigIcon, ArrowUpBigTopIcon, 
// CopyIcon,
DeleteIcon, 
// DuplicateIcon,
FrameIcon, GroupIcon, 
// LinkedPageIcon,
ResetIcon, } from '@blocksuite/icons/lit';
import { GfxBlockElementModel } from '@blocksuite/std/gfx';
// import { EdgelessClipboardController } from '../../clipboard/clipboard';
// import { duplicate } from '../../utils/clipboard-utils';
// import { moveConnectors } from '../../utils/connector';
import { deleteElements } from '../../utils/crud';
// import { createLinkedDocFromNote } from './render-linked-doc';
import { getEdgelessWith } from './utils';
export const moreActions = [
    // Selection Group: frame & group
    {
        id: 'Z.a.selection',
        actions: [
            {
                id: 'a.create-frame',
                label: 'Добавить рамку',
                icon: FrameIcon(),
                run(ctx) {
                    const frame = ctx.std
                        .get(EdgelessFrameManagerIdentifier)
                        .createFrameOnSelected();
                    if (!frame)
                        return;
                    const surface = getSurfaceComponent(ctx.std);
                    if (!surface)
                        return;
                    surface.fitToViewport(Bound.deserialize(frame.xywh));
                    ctx.track('CanvasElementAdded', {
                        control: 'context-menu',
                        type: 'frame',
                    });
                },
            },
            {
                id: 'b.create-group',
                label: 'Сгруппировать',
                icon: GroupIcon(),
                when(ctx) {
                    const models = ctx.getSurfaceModels();
                    if (models.length === 0)
                        return false;
                    return !models.some(model => ctx.matchModel(model, FrameBlockModel));
                },
                run(ctx) {
                    ctx.command.exec(createGroupFromSelectedCommand);
                },
            },
        ],
    },
    // Reordering Group
    {
        id: 'Z.b.reordering',
        actions: [
            {
                id: 'a.bring-to-front',
                label: 'Переместить на передний план',
                icon: ArrowUpBigTopIcon(),
                run(ctx) {
                    const models = ctx.getSurfaceModels();
                    reorderElements(ctx, models, 'front');
                },
            },
            {
                id: 'b.bring-forward',
                label: 'Переместить вперед',
                icon: ArrowUpBigIcon(),
                run(ctx) {
                    const models = ctx.getSurfaceModels();
                    reorderElements(ctx, models, 'forward');
                },
            },
            {
                id: 'c.send-backward',
                label: 'Переместить назад',
                icon: ArrowDownBigIcon(),
                run(ctx) {
                    const models = ctx.getSurfaceModels();
                    reorderElements(ctx, models, 'backward');
                },
            },
            {
                id: 'c.send-to-back',
                label: 'Переместить на заднюю позицию',
                icon: ArrowDownBigBottomIcon(),
                run(ctx) {
                    const models = ctx.getSurfaceModels();
                    reorderElements(ctx, models, 'back');
                },
            },
        ],
    },
    // Clipboard Group
    // Uses the same `ID` for both page and edgeless modes.
    {
        id: 'a.clipboard',
        actions: [
            // {
            //   id: 'copy',
            //   label: 'Копировать',
            //   icon: CopyIcon(),
            //   run(ctx) {
            //     const models = ctx.getSurfaceModels();
            //     if (!models.length) return;
            //     const edgelessClipboard = ctx.std.getOptional(
            //       EdgelessClipboardController
            //     );
            //     if (!edgelessClipboard) return;
            //     edgelessClipboard.copy();
            //   },
            // },
            // {
            //   id: 'duplicate',
            //   label: 'Дублировать',
            //   icon: DuplicateIcon(),
            //   run(ctx) {
            //     const models = ctx.getSurfaceModels();
            //     if (!models.length) return;
            //     const edgeless = getEdgelessWith(ctx);
            //     if (!edgeless) return;
            //     duplicate(edgeless, models).catch(console.error);
            //   },
            // },
            {
                id: 'reload',
                label: 'Обновить',
                icon: ResetIcon(),
                when(ctx) {
                    const models = ctx.getSurfaceModels();
                    if (models.length === 0)
                        return false;
                    return models.every(isRefreshableModel);
                },
                run(ctx) {
                    const blocks = ctx
                        .getSurfaceModels()
                        .map(model => ctx.view.getBlock(model.id))
                        .filter(isRefreshableBlock);
                    if (!blocks.length)
                        return;
                    for (const block of blocks) {
                        block.refreshData();
                    }
                },
            },
        ],
    },
    // Conversions Group
    {
        id: 'd.conversions',
        actions: [
        // {
        //   id: 'a.turn-into-linked-doc',
        //   label: 'Превратить в ссылку',
        //   icon: LinkedPageIcon(),
        //   when(ctx) {
        //     const models = ctx.getSurfaceModels();
        //     if (models.length !== 1) return false;
        //     return ctx.matchModel(models[0], NoteBlockModel);
        //   },
        //   run(ctx) {
        //     const model = ctx.getCurrentModelByType(NoteBlockModel);
        //     if (!model) return;
        //     let placeholder = '';
        //     for (const child of model.children) {
        //       if (matchModels(child, [ParagraphBlockModel])) {
        //         if (child.props.text.length === 0) continue;
        //         placeholder = child.props.text.toString();
        //         break;
        //       }
        //       break;
        //     }
        //     const create = async () => {
        //       const title = await promptDocTitle(ctx.std, placeholder);
        //       if (title === null) return;
        //       const edgeless = getEdgelessWith(ctx);
        //       if (!edgeless) return;
        //       const surfaceId = edgeless.surfaceBlockModel.id;
        //       if (!surfaceId) return;
        //       const linkedDoc = createLinkedDocFromNote(ctx.store, model, title);
        //       if (!linkedDoc) return;
        //       // Inserts linked doc card
        //       const cardId = ctx.std.get(EdgelessCRUDIdentifier).addBlock(
        //         EmbedSyncedDocBlockSchema.model.flavour,
        //         {
        //           xywh: model.xywh,
        //           style: 'syncedDoc',
        //           pageId: linkedDoc.id,
        //           index: model.index,
        //         },
        //         surfaceId
        //       );
        //       ctx.track('CanvasElementAdded', {
        //         control: 'context-menu',
        //         type: 'embed-synced-doc',
        //       });
        //       ctx.track('DocCreated', {
        //         control: 'turn into linked doc',
        //         type: 'embed-linked-doc',
        //       });
        //       ctx.track('LinkedDocCreated', {
        //         control: 'turn into linked doc',
        //         type: 'embed-linked-doc',
        //         other: 'new doc',
        //       });
        //       moveConnectors(model.id, cardId, ctx.std);
        //       // Deletes selected note
        //       ctx.store.transact(() => {
        //         ctx.store.deleteBlock(model);
        //       });
        //       ctx.gfx.selection.set({
        //         elements: [cardId],
        //         editing: false,
        //       });
        //     };
        //     create().catch(console.error);
        //   },
        // },
        ],
    },
    // Deleting Group
    {
        id: 'e.delete',
        label: 'Удалить',
        icon: DeleteIcon(),
        variant: 'destructive',
        run(ctx) {
            const models = ctx.getSurfaceModels();
            if (!models.length)
                return;
            const edgeless = getEdgelessWith(ctx);
            if (!edgeless)
                return;
            ctx.store.captureSync();
            deleteElements(edgeless, models);
            // Clears
            ctx.select('surface');
            ctx.reset();
        },
    },
];
function reorderElements(ctx, models, type) {
    if (!models.length)
        return;
    for (const model of models) {
        const index = ctx.gfx.layer.getReorderedIndex(model, type);
        // block should be updated in transaction
        if (model instanceof GfxBlockElementModel) {
            ctx.store.transact(() => {
                model.index = index;
            });
        }
        else {
            model.index = index;
        }
    }
}
function isRefreshableModel(model) {
    return (model instanceof AttachmentBlockModel ||
        model instanceof BookmarkBlockModel ||
        model instanceof ImageBlockModel ||
        isExternalEmbedModel(model));
}
function isRefreshableBlock(block) {
    return (!!block &&
        (block instanceof AttachmentBlockComponent ||
            block instanceof BookmarkBlockComponent ||
            block instanceof ImageBlockComponent ||
            isExternalEmbedBlockComponent(block)));
}
//# sourceMappingURL=more.js.map