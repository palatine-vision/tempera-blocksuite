import { getSelectedModelsCommand } from '@blocksuite/affine-shared/commands';
import { ImageIcon } from '@blocksuite/icons/lit';
import { insertImagesCommand } from '../commands';
import { PhotoTooltip } from './tooltips';
export const imageSlashMenuConfig = {
    items: [
        {
            name: 'Картинка',
            description: 'Вставить картинку.',
            icon: ImageIcon(),
            tooltip: {
                figure: PhotoTooltip,
                caption: 'Картинка',
            },
            group: '4_Content & Media@1',
            when: ({ model }) => model.store.schema.flavourSchemaMap.has('affine:image'),
            action: ({ std }) => {
                const [success, ctx] = std.command
                    .chain()
                    .pipe(getSelectedModelsCommand)
                    .pipe(insertImagesCommand, { removeEmptyLine: true })
                    .run();
                if (success)
                    ctx.insertedImageIds.catch(console.error);
            },
        },
    ],
};
//# sourceMappingURL=slash-menu.js.map