import { ImageBlockModel } from '@blocksuite/affine-model';
import { ActionPlacement, blockCommentToolbarButton, ToolbarModuleExtension, } from '@blocksuite/affine-shared/services';
import { BookmarkIcon, 
// CaptionIcon,
CopyIcon, DeleteIcon, DownloadIcon, DuplicateIcon, } from '@blocksuite/icons/lit';
import { BlockFlavourIdentifier } from '@blocksuite/std';
import { ImageBlockComponent } from '../image-block';
import { ImageEdgelessBlockComponent } from '../image-edgeless-block';
import { duplicate } from '../utils';
// const trackBaseProps = {
//   category: 'image',
//   type: 'card view',
// };
const builtinToolbarConfig = {
    actions: [
        {
            id: 'a.download',
            tooltip: 'Скачать',
            icon: DownloadIcon(),
            run(ctx) {
                const block = ctx.getCurrentBlockByType(ImageBlockComponent);
                block?.download();
            },
        },
        // {
        //   id: 'b.caption',
        //   tooltip: 'Подпись',
        //   icon: CaptionIcon(),
        //   run(ctx) {
        //     const block = ctx.getCurrentBlockByType(ImageBlockComponent);
        //     block?.captionEditor?.show();
        //     ctx.track('OpenedCaptionEditor', {
        //       ...trackBaseProps,
        //       control: 'add caption',
        //     });
        //   },
        // },
        {
            id: 'c.comment',
            ...blockCommentToolbarButton,
        },
        {
            placement: ActionPlacement.More,
            id: 'a.clipboard',
            actions: [
                {
                    id: 'a.copy',
                    label: 'Копировать',
                    icon: CopyIcon(),
                    run(ctx) {
                        const block = ctx.getCurrentBlockByType(ImageBlockComponent);
                        block?.copy();
                    },
                },
                {
                    id: 'b.duplicate',
                    label: 'Дублировать',
                    icon: DuplicateIcon(),
                    run(ctx) {
                        const block = ctx.getCurrentBlockByType(ImageBlockComponent);
                        if (!block)
                            return;
                        duplicate(block);
                    },
                },
            ],
        },
        {
            placement: ActionPlacement.More,
            id: 'b.conversions',
            actions: [
                {
                    id: 'a.turn-into-card-view',
                    label: 'Заменить на карточку',
                    icon: BookmarkIcon(),
                    when(ctx) {
                        const supported = ctx.store.schema.flavourSchemaMap.has('affine:attachment');
                        if (!supported)
                            return false;
                        const block = ctx.getCurrentBlockByType(ImageBlockComponent);
                        return Boolean(block?.blobUrl);
                    },
                    run(ctx) {
                        const block = ctx.getCurrentBlockByType(ImageBlockComponent);
                        block?.convertToCardView();
                    },
                },
            ],
        },
        {
            placement: ActionPlacement.More,
            id: 'c.delete',
            label: 'Удалить',
            icon: DeleteIcon(),
            variant: 'destructive',
            run(ctx) {
                const block = ctx.getCurrentBlockByType(ImageBlockComponent);
                if (!block)
                    return;
                ctx.store.deleteBlock(block.model);
            },
        },
    ],
    placement: 'inner',
};
const builtinSurfaceToolbarConfig = {
    actions: [
        {
            id: 'a.download',
            tooltip: 'Скачать',
            icon: DownloadIcon(),
            run(ctx) {
                const block = ctx.getCurrentBlockByType(ImageEdgelessBlockComponent);
                block?.download();
            },
        },
        // {
        //   id: 'b.caption',
        //   tooltip: 'Подпись',
        //   icon: CaptionIcon(),
        //   run(ctx) {
        //     const block = ctx.getCurrentBlockByType(ImageEdgelessBlockComponent);
        //     block?.captionEditor?.show();
        //     ctx.track('OpenedCaptionEditor', {
        //       ...trackBaseProps,
        //       control: 'add caption',
        //     });
        //   },
        // },
        {
            id: 'c.comment',
            ...blockCommentToolbarButton,
        },
    ],
    when: ctx => ctx.getSurfaceModelsByType(ImageBlockModel).length === 1,
};
export const createBuiltinToolbarConfigExtension = (flavour) => {
    const name = flavour.split(':').pop();
    return [
        ToolbarModuleExtension({
            id: BlockFlavourIdentifier(flavour),
            config: builtinToolbarConfig,
        }),
        ToolbarModuleExtension({
            id: BlockFlavourIdentifier(`affine:surface:${name}`),
            config: builtinSurfaceToolbarConfig,
        }),
    ];
};
//# sourceMappingURL=toolbar.js.map