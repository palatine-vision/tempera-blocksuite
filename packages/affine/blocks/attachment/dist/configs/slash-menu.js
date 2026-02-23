import { openSingleFileWith } from '@blocksuite/affine-shared/utils';
import { ExportToPdfIcon, FileIcon } from '@blocksuite/icons/lit';
import { addSiblingAttachmentBlocks } from '../utils';
import { AttachmentTooltip, PDFTooltip } from './tooltips';
export const attachmentSlashMenuConfig = {
    items: [
        {
            name: 'Вложение',
            description: 'Вставить файл в документ.',
            icon: FileIcon(),
            tooltip: {
                figure: AttachmentTooltip,
                caption: 'Вложение',
            },
            searchAlias: ['file'],
            group: '4_Content & Media@3',
            when: ({ model }) => model.store.schema.flavourSchemaMap.has('affine:attachment'),
            action: ({ std, model }) => {
                (async () => {
                    const file = await openSingleFileWith();
                    if (!file)
                        return;
                    await addSiblingAttachmentBlocks(std, [file], model);
                    if (model.text?.length === 0) {
                        std.store.deleteBlock(model);
                    }
                })().catch(console.error);
            },
        },
        {
            name: 'PDF файл',
            description: 'Вставить PDF файл в документ.',
            icon: ExportToPdfIcon(),
            tooltip: {
                figure: PDFTooltip,
                caption: 'PDF файл',
            },
            group: '4_Content & Media@4',
            when: ({ model }) => model.store.schema.flavourSchemaMap.has('affine:attachment'),
            action: ({ std, model }) => {
                (async () => {
                    const file = await openSingleFileWith();
                    if (!file)
                        return;
                    await addSiblingAttachmentBlocks(std, [file], model);
                    if (model.text?.length === 0) {
                        std.store.deleteBlock(model);
                    }
                })().catch(console.error);
            },
        },
    ],
};
//# sourceMappingURL=slash-menu.js.map