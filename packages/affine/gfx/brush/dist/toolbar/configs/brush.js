import { EdgelessCRUDIdentifier } from '@blocksuite/affine-block-surface';
import { packColor, } from '@blocksuite/affine-components/color-picker';
import { BrushElementModel, DefaultTheme, LineWidth, resolveColor, } from '@blocksuite/affine-model';
import { ToolbarModuleExtension, } from '@blocksuite/affine-shared/services';
import { getMostCommonResolvedValue, getMostCommonValue, } from '@blocksuite/affine-shared/utils';
// import {
//   DeleteIcon,
//   LockIcon,
//   MoreVerticalIcon,
//   UndoIcon,
// } from '@blocksuite/icons/lit';
import { BlockFlavourIdentifier } from '@blocksuite/std';
import { html } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';
export const brushToolbarConfig = {
    actions: [
        {
            id: 'a.brush-controls',
            content(ctx) {
                const models = ctx.getSurfaceModelsByType(BrushElementModel);
                if (!models.length)
                    return null;
                const lineWidth = getMostCommonValue(models, 'lineWidth') ?? LineWidth.Four;
                const enableCustomColor = ctx.features.getFlag('enable_color_picker');
                const theme = ctx.theme.edgeless$.value;
                const field = 'color';
                const firstModel = models[0];
                const originalColor = firstModel[field];
                const color = getMostCommonResolvedValue(models, field, color => resolveColor(color, theme)) ?? resolveColor(DefaultTheme.black, theme);
                const onPickColor = (e) => {
                    switch (e.type) {
                        case 'pick':
                            {
                                const color = e.detail.value;
                                const props = packColor(field, color);
                                const crud = ctx.std.get(EdgelessCRUDIdentifier);
                                models.forEach(model => {
                                    crud.updateElement(model.id, props);
                                });
                            }
                            break;
                        case 'start':
                            ctx.store.captureSync();
                            models.forEach(model => {
                                model.stash(field);
                            });
                            break;
                        case 'end':
                            ctx.store.transact(() => {
                                models.forEach(model => {
                                    model.pop(field);
                                });
                            });
                            break;
                    }
                };
                let hasCapturedSync = false;
                let syncTimeoutId = null;
                const resetSyncFlag = () => {
                    hasCapturedSync = false;
                    if (syncTimeoutId) {
                        clearTimeout(syncTimeoutId);
                        syncTimeoutId = null;
                    }
                };
                const onPick = (e) => {
                    e.stopPropagation();
                    const lineWidth = e.detail;
                    // Capture sync on first update (works for both click and drag)
                    if (!hasCapturedSync) {
                        ctx.store.captureSync();
                        hasCapturedSync = true;
                    }
                    // Reset the flag after a short delay to allow for new interaction sequences
                    if (syncTimeoutId) {
                        clearTimeout(syncTimeoutId);
                    }
                    syncTimeoutId = setTimeout(() => {
                        resetSyncFlag();
                    }, 300);
                    const crud = ctx.std.get(EdgelessCRUDIdentifier);
                    for (const model of models) {
                        crud.updateElement(model.id, { lineWidth });
                    }
                };
                // const actionsRowStyles = styleMap({
                //   display: 'flex',
                //   alignItems: 'center',
                //   gap: '8px',
                //   paddingTop: '8px',
                // });
                const appTheme = ctx.theme.app$.value;
                const containerStyles = styleMap({
                    display: 'flex',
                    // flexDirection: 'column',
                    gap: '0',
                    padding: '0',
                    // height: '80px',
                    // width: '250px',
                    boxSizing: 'border-box',
                    // position: 'absolute',
                    // borderRadius: '16px',
                    // left: '-110px',
                    // top: '-40px',
                    background: appTheme === 'light'
                        ? 'var(--affine-v2-layer-background-overlayPanel, #ffffff)'
                        : 'var(--affine-v2-layer-background-overlayPanel, var(--affine-background-overlay-panel-color))',
                });
                return html `
          <div
            data-orientation="vertical"
            style=${containerStyles}
          >
            <div style="position: relative; display: flex; align-items: center; gap: 16px;">
               <edgeless-line-width-panel
                .horizontal=${true}
                .selectedSize=${lineWidth}
                @select=${onPick}
                ></edgeless-line-width-panel>
                <edgeless-color-picker-button
                  class="color"
                  .label="${'Цвет'}"
                  .pick=${onPickColor}
                  .color=${color}
                  .theme=${theme}
                  .originalColor=${originalColor}
                  .palettes=${DefaultTheme.StrokeColorShortPalettes}
                  .enableCustomColor=${enableCustomColor}
                >
                </edgeless-color-picker-button>
            </div>

            <!-- Bottom section: Color Palette -->
            <!-- <div style="padding: 25px;"> -->
            <!-- </div> -->
          </div>
        `;
            },
        },
    ],
    when: ctx => ctx.getSurfaceModelsByType(BrushElementModel).length > 0,
};
export const brushToolbarExtension = ToolbarModuleExtension({
    id: BlockFlavourIdentifier('affine:surface:brush'),
    config: brushToolbarConfig,
});
//# sourceMappingURL=brush.js.map