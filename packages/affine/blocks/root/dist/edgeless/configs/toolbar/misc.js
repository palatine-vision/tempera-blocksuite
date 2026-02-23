import { EdgelessFrameManagerIdentifier } from '@blocksuite/affine-block-frame';
import { EdgelessCRUDIdentifier, getSurfaceComponent, } from '@blocksuite/affine-block-surface';
import { ConnectorTool } from '@blocksuite/affine-gfx-connector';
import { createGroupCommand, createGroupFromSelectedCommand, ungroupCommand, } from '@blocksuite/affine-gfx-group';
import { ConnectorElementModel, DEFAULT_CONNECTOR_MODE, GroupElementModel, MindmapElementModel, } from '@blocksuite/affine-model';
import { ActionPlacement, } from '@blocksuite/affine-shared/services';
import { Bound } from '@blocksuite/global/gfx';
import { AlignLeftIcon, ConnectorCIcon, FrameIcon, GroupingIcon, LockIcon, ReleaseFromGroupIcon, UnlockIcon, } from '@blocksuite/icons/lit';
import { html } from 'lit';
import { renderAlignmentMenu } from './alignment';
import { moreActions } from './more';
export const builtinMiscToolbarConfig = {
    actions: [
        {
            placement: ActionPlacement.Start,
            id: 'a.release-from-group',
            tooltip: 'Освободить из группы',
            icon: ReleaseFromGroupIcon(),
            when(ctx) {
                const models = ctx.getSurfaceModels();
                if (models.length !== 1)
                    return false;
                return ctx.matchModel(models[0].group, GroupElementModel);
            },
            run(ctx) {
                const models = ctx.getSurfaceModels();
                if (models.length !== 1)
                    return;
                const firstModel = models[0];
                if (firstModel.isLocked())
                    return;
                if (!ctx.matchModel(firstModel.group, GroupElementModel))
                    return;
                const group = firstModel.group;
                // oxlint-disable-next-line unicorn/prefer-dom-node-remove
                group.removeChild(firstModel);
                firstModel.index = ctx.gfx.layer.generateIndex();
                const parent = group.group;
                if (parent && parent instanceof GroupElementModel) {
                    parent.addChild(firstModel);
                }
            },
        },
        {
            placement: ActionPlacement.Start,
            id: 'b.add-frame',
            label: 'Холст',
            showLabel: true,
            tooltip: 'Холст',
            icon: FrameIcon(),
            when(ctx) {
                const models = ctx.getSurfaceModels();
                if (models.length < 2)
                    return false;
                if (models.some(model => ctx.matchModel(model.group, MindmapElementModel)))
                    return false;
                if (models.length ===
                    models.filter(model => model instanceof ConnectorElementModel).length)
                    return false;
                return true;
            },
            run(ctx) {
                const models = ctx.getSurfaceModels();
                if (models.length < 2)
                    return;
                const surface = getSurfaceComponent(ctx.std);
                if (!surface)
                    return;
                const frameManager = ctx.std.get(EdgelessFrameManagerIdentifier);
                const frame = frameManager.createFrameOnSelected();
                if (!frame)
                    return;
                // TODO(@fundon): should be a command
                surface.fitToViewport(Bound.deserialize(frame.xywh));
                ctx.track('CanvasElementAdded', {
                    control: 'context-menu',
                    type: 'frame',
                });
            },
        },
        {
            placement: ActionPlacement.Start,
            id: 'c.add-group',
            label: 'Группа',
            showLabel: true,
            tooltip: 'Группа',
            icon: GroupingIcon(),
            when(ctx) {
                const models = ctx.getSurfaceModels();
                if (models.length < 2)
                    return false;
                if (ctx.matchModel(models[0], GroupElementModel))
                    return false;
                if (models.some(model => ctx.matchModel(model.group, MindmapElementModel)))
                    return false;
                if (models.length ===
                    models.filter(model => ctx.matchModel(model, ConnectorElementModel))
                        .length)
                    return false;
                return true;
            },
            run(ctx) {
                const models = ctx.getSurfaceModels();
                if (models.length < 2)
                    return;
                // TODO(@fundon): should be a command
                ctx.command.exec(createGroupFromSelectedCommand);
            },
        },
        {
            placement: ActionPlacement.Start,
            id: 'd.alignment',
            when(ctx) {
                const models = ctx.getSurfaceModels();
                if (models.length < 2)
                    return false;
                if (models.some(model => model.group instanceof MindmapElementModel))
                    return false;
                if (models.length ===
                    models.filter(model => model instanceof ConnectorElementModel).length)
                    return false;
                return true;
            },
            content(ctx) {
                const models = ctx.getSurfaceModels();
                if (models.length < 2)
                    return null;
                return renderAlignmentMenu(ctx, models, {
                    icon: AlignLeftIcon(),
                    label: 'Выровнять объекты',
                    tooltip: 'Выровнять объекты',
                });
            },
        },
        {
            placement: ActionPlacement.End,
            id: 'ai.regenerate-image',
            label: 'Регенерировать',
            tooltip: 'Регенерировать это изображение',
            when(ctx) {
                const models = ctx.getSurfaceModels();
                return models.length === 1 && models[0].flavour === 'affine:image';
            },
            run: async (ctx) => {
                const models = ctx.getSurfaceModels();
                if (!models.length) {
                    return;
                }
                const block = ctx.gfx.getElementById(models[0].id);
                if (!block) {
                    return;
                }
                const model = block.model || block;
                const sourceId = model.props?.sourceId || model.props?.sourceId$?.peek();
                if (!sourceId) {
                    return;
                }
                const blob = await ctx.std.workspace.blobSync.get(sourceId);
                if (!blob) {
                    return;
                }
                // TODO: maybe return later
                // const blockId = model.id;
                let modal = document.querySelector('ai-modal-widget');
                if (!modal) {
                    modal = document.createElement('ai-modal-widget');
                    modal.std = ctx.std;
                    document.body.appendChild(modal);
                }
                else {
                    modal.std = ctx.std;
                }
                // AiToolModalElement
                modal.open('regenerate', blob);
            },
            icon: html `<svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M13.8281 1.25L13.9406 0.949062C14.1562 0.378125 14.7031 0 15.3125 0C15.9219 0 16.4687 0.378125 16.6844 0.949062L17.3312 2.66125C17.3312 2.66313 17.3312 2.665 17.3344 2.66656C17.3344 2.66781 17.3375 2.66906 17.3375 2.66969L19.05 3.31531C19.329 3.42038 19.5694 3.608 19.739 3.85316C19.9087 4.09832 19.9995 4.38937 19.9995 4.6875C19.9995 4.98563 19.9087 5.27668 19.739 5.52184C19.5694 5.767 19.329 5.95462 19.05 6.05969L18.75 6.17312V15.625C18.75 16.7853 18.2906 17.8981 17.4687 18.7184C16.648 19.5386 15.5353 19.9996 14.375 20H4.375C3.21562 20 2.10312 19.5391 1.28125 18.7184C0.461455 17.8976 0.000684523 16.7851 0 15.625L0 5.625C0.000684523 4.46489 0.461455 3.35241 1.28125 2.53156C2.10199 1.71137 3.21469 1.25045 4.375 1.25H13.8281ZM17.3281 16.6488L10.2812 9.6025C8.57187 7.89406 5.80312 7.89406 4.09375 9.6025L1.25 12.4462V15.625C1.24972 16.0354 1.33046 16.4419 1.48758 16.8211C1.6447 17.2003 1.87512 17.5447 2.16562 17.8347C2.4557 18.1249 2.80014 18.3551 3.17923 18.5122C3.55833 18.6692 3.96466 18.7501 4.375 18.75H14.375C15.2031 18.75 16 18.4206 16.5844 17.8347C16.919 17.5008 17.1733 17.0953 17.3281 16.6488ZM15.1094 1.39C15.1406 1.30562 15.2219 1.25 15.3125 1.25C15.4031 1.25 15.4844 1.30562 15.5156 1.39L16.1594 3.1025C16.225 3.27063 16.3219 3.42313 16.45 3.55031C16.5781 3.6775 16.7281 3.77594 16.8969 3.83938L18.6094 4.485C18.6937 4.51688 18.75 4.5975 18.75 4.6875C18.75 4.7775 18.6937 4.85812 18.6094 4.89L16.8969 5.53563C16.7281 5.59906 16.5781 5.6975 16.45 5.82469C16.3219 5.95188 16.225 6.10438 16.1594 6.2725L15.5156 7.985C15.4844 8.06938 15.4031 8.125 15.3125 8.125C15.2219 8.125 15.1406 8.06938 15.1094 7.985L14.4656 6.2725C14.4 6.10438 14.3031 5.95188 14.175 5.82469C14.0469 5.6975 13.8969 5.59906 13.7281 5.53563L12.0156 4.89C11.9312 4.85812 11.875 4.7775 11.875 4.6875C11.875 4.5975 11.9312 4.51688 12.0156 4.485L13.7281 3.83938C13.8969 3.77594 14.0469 3.6775 14.175 3.55031C14.3031 3.42313 14.4 3.27063 14.4656 3.1025L15.1094 1.39Z" fill="currentColor"/>
      </svg>`
        },
        {
            placement: ActionPlacement.End,
            id: 'ai.upscale-image',
            label: 'Увеличить разрешение',
            tooltip: 'Увеличить разрешение изображения',
            when(ctx) {
                const models = ctx.getSurfaceModels();
                return models.length === 1 && models[0].flavour === 'affine:image';
            },
            run: async (ctx) => {
                const models = ctx.getSurfaceModels();
                if (!models.length)
                    return;
                const block = ctx.gfx.getElementById(models[0].id);
                if (!block)
                    return;
                const model = block.model || block;
                const sourceId = model.props?.sourceId || model.props?.sourceId$?.peek();
                if (!sourceId) {
                    return;
                }
                const blob = await ctx.std.workspace.blobSync.get(sourceId);
                if (!blob) {
                    return;
                }
                let modal = document.querySelector('ai-modal-widget');
                if (!modal) {
                    modal = document.createElement('ai-modal-widget');
                    modal.std = ctx.std;
                    document.body.appendChild(modal);
                }
                else {
                    modal.std = ctx.std;
                }
                modal.open('upscale', blob);
            },
            icon: html `<svg width="24" height="24" viewBox="5 5 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M27.563 18.583C28.9276 18.583 29.6097 19.2654 29.6099 20.6299V27.4541C29.6099 28.8189 28.9278 29.5019 27.563 29.502H20.7388C19.374 29.5019 18.6919 28.8189 18.6919 27.4541V20.6299C18.6921 19.2654 19.3742 18.583 20.7388 18.583H27.563ZM25.439 10.1914C26.6324 10.1915 27.6659 10.4906 28.395 11.2197C29.1241 11.949 29.4233 12.9823 29.4233 14.1758C29.4233 14.5897 29.0872 14.9254 28.6733 14.9258C28.2591 14.9258 27.9234 14.59 27.9233 14.1758C27.9233 13.2137 27.6831 12.6291 27.3345 12.2803C26.9858 11.9316 26.401 11.6915 25.439 11.6914H14.6577C13.6955 11.6914 13.111 11.9317 12.7622 12.2803C12.4134 12.629 12.1734 13.2134 12.1733 14.1758V24.957C12.1734 25.9194 12.4134 26.5038 12.7622 26.8525C13.111 27.2012 13.6955 27.4414 14.6577 27.4414C15.0716 27.4417 15.4076 27.7775 15.4077 28.1914C15.4075 28.6053 15.0716 28.9411 14.6577 28.9414C13.4642 28.9414 12.431 28.6422 11.7017 27.9131C10.9724 27.1838 10.6734 26.1506 10.6733 24.957V14.1758C10.6734 12.9822 10.9724 11.949 11.7017 11.2197C12.431 10.4907 13.4642 10.1914 14.6577 10.1914H25.439Z" fill="currentColor"/>
      <path d="M15.615 15.0284C15.5479 15.0258 15.4814 15.0369 15.4193 15.0609C15.2951 15.1088 15.1991 15.2058 15.1521 15.331C15.1286 15.3936 15.1179 15.4604 15.1208 15.5279L15.2919 19.4417C15.3044 19.7284 15.5457 19.9697 15.8309 19.9808C16.1162 19.9918 16.3372 19.7684 16.3247 19.4817L16.2084 16.8204L18.9772 19.6043L19.6752 18.8987L16.9059 16.1144L19.5535 16.217C19.8387 16.228 20.0598 16.0046 20.0473 15.7179C20.0415 15.5746 19.9779 15.4427 19.8803 15.3451C19.7828 15.2476 19.6508 15.1848 19.5087 15.1793L15.615 15.0284Z" fill="currentColor"/>
      </svg>
      `
        },
        {
            placement: ActionPlacement.End,
            id: 'ai.mask-image',
            label: 'Маска',
            tooltip: 'Маска',
            when(ctx) {
                const models = ctx.getSurfaceModels();
                return models.length === 1 && models[0].flavour === 'affine:image';
            },
            run: async (ctx) => {
                const models = ctx.getSurfaceModels();
                if (!models.length)
                    return;
                const blockElemant = ctx.gfx.getElementById(models[0].id);
                if (!blockElemant)
                    return;
                const block = models[0];
                const sourceId = block.props?.sourceId;
                if (!sourceId)
                    return;
                const blob = await ctx.std.workspace.blobSync.get(sourceId);
                if (!blob)
                    return;
                let modal = document.querySelector('ai-modal-widget');
                if (!modal) {
                    modal = document.createElement('ai-modal-widget');
                    modal.std = ctx.std;
                    document.body.appendChild(modal);
                }
                else {
                    modal.std = ctx.std;
                }
                modal.open('mask', blob);
            },
            icon: html `<svg width="22" height="22" viewBox="5 5 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M29.8774 14.1228C29.4789 13.7243 28.9385 13.5005 28.3749 13.5005C27.8114 13.5005 27.271 13.7243 26.8725 14.1228L25.9358 15.0594L28.9408 18.0643L29.8774 17.1277C30.2759 16.7292 30.4997 16.1888 30.4997 15.6252C30.4997 15.0617 30.2759 14.5213 29.8774 14.1228ZM28.0819 18.9233L25.0769 15.9183L15.2412 25.754C14.7416 26.2534 14.3743 26.8694 14.1726 27.5463L13.525 29.7199C13.4937 29.8248 13.4914 29.9362 13.5182 30.0423C13.5451 30.1484 13.6001 30.2453 13.6775 30.3227C13.7549 30.4001 13.8518 30.4551 13.9579 30.4819C14.064 30.5088 14.1754 30.5065 14.2803 30.4752L16.4539 29.8276C17.1308 29.6259 17.7468 29.2586 18.2462 28.759L28.0819 18.9233Z" fill="currentColor"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M14.9998 11.5005C15.0975 11.5005 15.1927 11.5324 15.2707 11.5913C15.3488 11.6502 15.4055 11.7329 15.4324 11.8269L15.9202 13.5346C16.0253 13.9023 16.2223 14.2372 16.4928 14.5077C16.7632 14.7781 17.0982 14.9752 17.4659 15.0802L19.1737 15.568C19.2676 15.595 19.3503 15.6517 19.4091 15.7298C19.4679 15.8078 19.4998 15.9029 19.4998 16.0007C19.4998 16.0984 19.4679 16.1935 19.4091 16.2715C19.3503 16.3496 19.2676 16.4063 19.1737 16.4333L17.4659 16.9211C17.0982 17.0261 16.7632 17.2232 16.4928 17.4936C16.2223 17.7641 16.0253 18.099 15.9202 18.4667L15.4324 20.1744C15.4055 20.2684 15.3487 20.351 15.2706 20.4098C15.1926 20.4687 15.0975 20.5005 14.9998 20.5005C14.902 20.5005 14.8069 20.4687 14.7289 20.4098C14.6508 20.351 14.594 20.2684 14.5671 20.1744L14.0793 18.4667C13.9743 18.099 13.7772 17.7641 13.5067 17.4936C13.2363 17.2232 12.9014 17.0261 12.5336 16.9211L10.8259 16.4333C10.7319 16.4063 10.6492 16.3496 10.5904 16.2715C10.5316 16.1935 10.4998 16.0984 10.4998 16.0007C10.4998 15.9029 10.5316 15.8078 10.5904 15.7298C10.6492 15.6517 10.7319 15.595 10.8259 15.568L12.5336 15.0802C12.9014 14.9752 13.2363 14.7781 13.5067 14.5077C13.7772 14.2372 13.9743 13.9023 14.0793 13.5346L14.5671 11.8269C14.594 11.7329 14.6507 11.6502 14.7288 11.5913C14.8069 11.5324 14.902 11.5005 14.9998 11.5005Z" fill="currentColor"/>
</svg>
`
        },
        {
            placement: ActionPlacement.End,
            id: 'a.draw-connector',
            label: 'Нарисовать соединитель',
            tooltip: 'Нарисовать соединитель',
            icon: ConnectorCIcon(),
            when(ctx) {
                const models = ctx.getSurfaceModels();
                if (models.length !== 1)
                    return false;
                return !ctx.matchModel(models[0], ConnectorElementModel);
            },
            content(ctx) {
                const models = ctx.getSurfaceModels();
                if (!models.length)
                    return null;
                const { label, 
                // icon,
                tooltip } = this;
                const quickConnect = (e) => {
                    e.stopPropagation();
                    const { x, y } = e;
                    const point = ctx.gfx.viewport.toViewCoordFromClientCoord([x, y]);
                    ctx.store.captureSync();
                    ctx.gfx.tool.setTool(ConnectorTool, { mode: DEFAULT_CONNECTOR_MODE });
                    const ctc = ctx.gfx.tool.get(ConnectorTool);
                    ctc.quickConnect(point, models[0]);
                };
                return html `
          <editor-icon-button
            data-testid="${'draw-connector'}"
            aria-label=${label}
            .tooltip=${tooltip}
            @click=${quickConnect}
          >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M2.3999 12C2.3999 11.7613 2.49472 11.5324 2.66351 11.3636C2.83229 11.1948 3.06121 11.1 3.2999 11.1H18.4079L15.8879 8.76C15.8012 8.67963 15.7312 8.58298 15.6819 8.47556C15.6326 8.36814 15.6049 8.25206 15.6005 8.13394C15.596 8.01583 15.6149 7.89799 15.6559 7.78716C15.697 7.67633 15.7595 7.57467 15.8399 7.488C16.0022 7.31296 16.2274 7.20956 16.466 7.20056C16.5841 7.1961 16.7019 7.21495 16.8127 7.25604C16.9236 7.29712 17.0252 7.35963 17.1119 7.44L21.3119 11.34C21.4028 11.4242 21.4753 11.5264 21.5249 11.6399C21.5744 11.7535 21.6 11.8761 21.6 12C21.6 12.1239 21.5744 12.2465 21.5249 12.3601C21.4753 12.4736 21.4028 12.5758 21.3119 12.66L17.1119 16.56C16.9369 16.7223 16.7045 16.8084 16.466 16.7994C16.2274 16.7904 16.0022 16.687 15.8399 16.512C15.6776 16.337 15.5915 16.1046 15.6005 15.8661C15.6095 15.6275 15.7129 15.4023 15.8879 15.24L18.4079 12.9H3.2999C3.06121 12.9 2.83229 12.8052 2.66351 12.6364C2.49472 12.4676 2.3999 12.2387 2.3999 12Z" fill="currentColor"/>
          </svg>
          </editor-icon-button>
        `;
            },
        },
        {
            placement: ActionPlacement.End,
            id: 'b.lock',
            tooltip: 'Заблокировать',
            icon: LockIcon(),
            run(ctx) {
                const models = ctx.getSurfaceModels();
                if (!models.length)
                    return;
                // get most top selected elements(*) from tree, like in a tree below
                //         G0
                //        /  \
                //      E1*  G1
                //          /  \
                //        E2*  E3*
                //
                // (*) selected elements, [E1, E2, E3]
                // return [E1]
                const elements = Array.from(new Set(models.map(model => ctx.matchModel(model.group, MindmapElementModel)
                    ? model.group
                    : model)));
                const levels = elements.map(element => element.groups.length);
                const topElement = elements[levels.indexOf(Math.min(...levels))];
                const otherElements = elements.filter(element => element !== topElement);
                ctx.store.captureSync();
                // release other elements from their groups and group with top element
                otherElements.forEach(element => {
                    // oxlint-disable-next-line unicorn/prefer-dom-node-remove
                    element.group?.removeChild(element);
                    topElement.group?.addChild(element);
                });
                if (otherElements.length === 0) {
                    topElement.lock();
                    ctx.gfx.selection.set({
                        editing: false,
                        elements: [topElement.id],
                    });
                    track(ctx, topElement, 'lock');
                    return;
                }
                const [_, { groupId }] = ctx.command.exec(createGroupCommand, {
                    elements: [topElement, ...otherElements],
                });
                if (groupId) {
                    const element = ctx.std
                        .get(EdgelessCRUDIdentifier)
                        .getElementById(groupId);
                    if (element) {
                        element.lock();
                        ctx.gfx.selection.set({
                            editing: false,
                            elements: [groupId],
                        });
                        track(ctx, element, 'group-lock');
                        return;
                    }
                }
                for (const element of elements) {
                    element.lock();
                    track(ctx, element, 'lock');
                }
                ctx.gfx.selection.set({
                    editing: false,
                    elements: elements.map(e => e.id),
                });
            },
        },
        // More actions
        ...moreActions.map(action => ({
            ...action,
            placement: ActionPlacement.More,
        })),
    ],
    when(ctx) {
        const models = ctx.getSurfaceModels();
        return models.length > 0 && !models.some(model => model.isLocked());
    },
};
export const builtinLockedToolbarConfig = {
    actions: [
        {
            placement: ActionPlacement.End,
            id: 'b.unlock',
            label: 'Нажмите, чтобы разблокировать',
            showLabel: true,
            icon: UnlockIcon(),
            run(ctx) {
                const models = ctx.getSurfaceModels();
                if (!models.length)
                    return;
                const elements = new Set(models.map(model => ctx.matchModel(model.group, MindmapElementModel)
                    ? model.group
                    : model));
                ctx.store.captureSync();
                for (const element of elements) {
                    if (element instanceof GroupElementModel) {
                        ctx.command.exec(ungroupCommand, { group: element });
                    }
                    else {
                        element.lockedBySelf = false;
                    }
                    track(ctx, element, 'unlock');
                }
            },
        },
    ],
    when: ctx => ctx.getSurfaceModels().some(model => model.isLocked()),
};
function track(ctx, element, control) {
    ctx.track('EdgelessElementLocked', {
        control,
        type: 'type' in element
            ? element.type
            : (element.flavour.split(':')[1] ?? element.flavour),
    });
}
//# sourceMappingURL=misc.js.map