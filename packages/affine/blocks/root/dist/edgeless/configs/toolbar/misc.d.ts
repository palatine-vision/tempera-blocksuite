import { ActionPlacement, type ToolbarContext } from '@blocksuite/affine-shared/services';
export declare const builtinMiscToolbarConfig: {
    readonly actions: [{
        readonly placement: ActionPlacement.Start;
        readonly id: "a.release-from-group";
        readonly tooltip: "Освободить из группы";
        readonly icon: import("lit-html").TemplateResult<1>;
        readonly when: (ctx: ToolbarContext) => boolean;
        readonly run: (ctx: ToolbarContext) => void;
    }, {
        readonly placement: ActionPlacement.Start;
        readonly id: "b.add-frame";
        readonly label: "Холст";
        readonly showLabel: true;
        readonly tooltip: "Холст";
        readonly icon: import("lit-html").TemplateResult<1>;
        readonly when: (ctx: ToolbarContext) => boolean;
        readonly run: (ctx: ToolbarContext) => void;
    }, {
        readonly placement: ActionPlacement.Start;
        readonly id: "c.add-group";
        readonly label: "Группа";
        readonly showLabel: true;
        readonly tooltip: "Группа";
        readonly icon: import("lit-html").TemplateResult<1>;
        readonly when: (ctx: ToolbarContext) => boolean;
        readonly run: (ctx: ToolbarContext) => void;
    }, {
        readonly placement: ActionPlacement.Start;
        readonly id: "d.alignment";
        readonly when: (ctx: ToolbarContext) => boolean;
        readonly content: (ctx: ToolbarContext) => import("lit-html").TemplateResult<1> | null;
    }, {
        readonly placement: ActionPlacement.End;
        readonly id: "ai.regenerate-image";
        readonly label: "Регенерировать";
        readonly tooltip: "Регенерировать это изображение";
        readonly when: (ctx: ToolbarContext) => boolean;
        readonly run: (ctx: ToolbarContext) => Promise<void>;
        readonly icon: import("lit-html").TemplateResult<1>;
    }, {
        readonly placement: ActionPlacement.End;
        readonly id: "ai.upscale-image";
        readonly label: "Увеличить разрешение";
        readonly tooltip: "Увеличить разрешение изображения";
        readonly when: (ctx: ToolbarContext) => boolean;
        readonly run: (ctx: ToolbarContext) => Promise<void>;
        readonly icon: import("lit-html").TemplateResult<1>;
    }, {
        readonly placement: ActionPlacement.End;
        readonly id: "ai.mask-image";
        readonly label: "Маска";
        readonly tooltip: "Маска";
        readonly when: (ctx: ToolbarContext) => boolean;
        readonly run: (ctx: ToolbarContext) => Promise<void>;
        readonly icon: import("lit-html").TemplateResult<1>;
    }, {
        placement: ActionPlacement.End;
        id: string;
        label: string;
        tooltip: string;
        icon: import("lit-html").TemplateResult<1>;
        when(ctx: ToolbarContext): boolean;
        content(ctx: ToolbarContext): import("lit-html").TemplateResult<1> | null;
    }, {
        readonly placement: ActionPlacement.End;
        readonly id: "b.lock";
        readonly tooltip: "Заблокировать";
        readonly icon: import("lit-html").TemplateResult<1>;
        readonly run: (ctx: ToolbarContext) => void;
    }, ...({
        placement: ActionPlacement;
        id: "Z.a.selection";
        actions: [{
            readonly id: "a.create-frame";
            readonly label: "Добавить рамку";
            readonly icon: import("lit-html").TemplateResult<1>;
            readonly run: (ctx: ToolbarContext) => void;
        }, {
            readonly id: "b.create-group";
            readonly label: "Сгруппировать";
            readonly icon: import("lit-html").TemplateResult<1>;
            readonly when: (ctx: ToolbarContext) => boolean;
            readonly run: (ctx: ToolbarContext) => void;
        }];
    } | {
        placement: ActionPlacement;
        id: "Z.b.reordering";
        actions: [{
            readonly id: "a.bring-to-front";
            readonly label: "Переместить на передний план";
            readonly icon: import("lit-html").TemplateResult<1>;
            readonly run: (ctx: ToolbarContext) => void;
        }, {
            readonly id: "b.bring-forward";
            readonly label: "Переместить вперед";
            readonly icon: import("lit-html").TemplateResult<1>;
            readonly run: (ctx: ToolbarContext) => void;
        }, {
            readonly id: "c.send-backward";
            readonly label: "Переместить назад";
            readonly icon: import("lit-html").TemplateResult<1>;
            readonly run: (ctx: ToolbarContext) => void;
        }, {
            readonly id: "c.send-to-back";
            readonly label: "Переместить на заднюю позицию";
            readonly icon: import("lit-html").TemplateResult<1>;
            readonly run: (ctx: ToolbarContext) => void;
        }];
    } | {
        placement: ActionPlacement;
        id: "a.clipboard";
        actions: [{
            readonly id: "reload";
            readonly label: "Обновить";
            readonly icon: import("lit-html").TemplateResult<1>;
            readonly when: (ctx: ToolbarContext) => boolean;
            readonly run: (ctx: ToolbarContext) => void;
        }];
    } | {
        placement: ActionPlacement;
        id: "d.conversions";
        actions: [];
    } | {
        placement: ActionPlacement;
        id: "e.delete";
        label: "Удалить";
        icon: import("lit-html").TemplateResult<1>;
        variant: "destructive";
        run: (ctx: ToolbarContext) => void;
    })[]];
    readonly when: (ctx: ToolbarContext) => boolean;
};
export declare const builtinLockedToolbarConfig: {
    readonly actions: [{
        readonly placement: ActionPlacement.End;
        readonly id: "b.unlock";
        readonly label: "Нажмите, чтобы разблокировать";
        readonly showLabel: true;
        readonly icon: import("lit-html").TemplateResult<1>;
        readonly run: (ctx: ToolbarContext) => void;
    }];
    readonly when: (ctx: ToolbarContext) => boolean;
};
//# sourceMappingURL=misc.d.ts.map