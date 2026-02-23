import type { ToolbarContext } from '@blocksuite/affine-shared/services';
export declare const moreActions: [{
    readonly id: "Z.a.selection";
    readonly actions: [{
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
}, {
    readonly id: "Z.b.reordering";
    readonly actions: [{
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
}, {
    readonly id: "a.clipboard";
    readonly actions: [{
        readonly id: "reload";
        readonly label: "Обновить";
        readonly icon: import("lit-html").TemplateResult<1>;
        readonly when: (ctx: ToolbarContext) => boolean;
        readonly run: (ctx: ToolbarContext) => void;
    }];
}, {
    readonly id: "d.conversions";
    readonly actions: [];
}, {
    readonly id: "e.delete";
    readonly label: "Удалить";
    readonly icon: import("lit-html").TemplateResult<1>;
    readonly variant: "destructive";
    readonly run: (ctx: ToolbarContext) => void;
}];
//# sourceMappingURL=more.d.ts.map