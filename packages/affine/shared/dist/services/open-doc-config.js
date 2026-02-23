import { createIdentifier } from '@blocksuite/global/di';
import { CenterPeekIcon, ExpandFullIcon } from '@blocksuite/icons/lit';
export const OpenDocExtensionIdentifier = createIdentifier('AffineOpenDocExtension');
const defaultConfig = {
    items: [
        {
            type: 'open-in-active-view',
            label: 'Открыть этот документ',
            icon: ExpandFullIcon(),
        },
        {
            type: 'open-in-center-peek',
            label: 'Открыть в центре',
            icon: CenterPeekIcon(),
        },
    ],
};
export const OpenDocExtension = (config) => ({
    setup: di => {
        di.override(OpenDocExtensionIdentifier, () => {
            const allowedOpenDocModes = new Set(config.items.map(item => item.type));
            return {
                isAllowed: (mode) => allowedOpenDocModes.has(mode),
                items: config.items,
            };
        });
    },
});
export const DefaultOpenDocExtension = OpenDocExtension(defaultConfig);
//# sourceMappingURL=open-doc-config.js.map