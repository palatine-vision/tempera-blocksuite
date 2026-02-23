import { LitElement, type PropertyValues } from 'lit';
declare const EmojiMenu_base: typeof LitElement & import("@blocksuite/global/utils").Constructor<import("@blocksuite/global/lit").DisposableClass>;
export declare class EmojiMenu extends EmojiMenu_base {
    firstUpdated(props: PropertyValues): void;
    accessor onEmojiSelect: (data: any) => void;
    accessor theme: 'light' | 'dark';
    accessor emojiMenu: HTMLElement;
    render(): import("lit-html").TemplateResult<1>;
}
export {};
//# sourceMappingURL=emoji-menu.d.ts.map