export declare const groupToolbarConfig: {
    readonly actions: [{
        readonly id: "b.rename";
        readonly tooltip: "Переименовать";
        readonly icon: import("lit-html").TemplateResult<1>;
        readonly when: (ctx: import("@blocksuite/affine-shared/services").ToolbarContext) => boolean;
        readonly run: (ctx: import("@blocksuite/affine-shared/services").ToolbarContext) => void;
    }, {
        readonly id: "b.ungroup";
        readonly tooltip: "Разгруппировать";
        readonly icon: import("lit-html").TemplateResult<1>;
        readonly run: (ctx: import("@blocksuite/affine-shared/services").ToolbarContext) => void;
    }];
    readonly when: (ctx: import("@blocksuite/affine-shared/services").ToolbarContext) => boolean;
};
export declare const groupToolbarExtension: import("@blocksuite/store").ExtensionType;
//# sourceMappingURL=config.d.ts.map