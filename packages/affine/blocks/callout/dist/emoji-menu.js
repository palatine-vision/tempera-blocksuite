var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
import { WithDisposable } from '@blocksuite/global/lit';
import data from '@emoji-mart/data';
import { Picker } from 'emoji-mart';
import { html, LitElement } from 'lit';
import { property, query } from 'lit/decorators.js';
let EmojiMenu = (() => {
    let _classSuper = WithDisposable(LitElement);
    let _onEmojiSelect_decorators;
    let _onEmojiSelect_initializers = [];
    let _onEmojiSelect_extraInitializers = [];
    let _theme_decorators;
    let _theme_initializers = [];
    let _theme_extraInitializers = [];
    let _emojiMenu_decorators;
    let _emojiMenu_initializers = [];
    let _emojiMenu_extraInitializers = [];
    return class EmojiMenu extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _onEmojiSelect_decorators = [property({ attribute: false })];
            _theme_decorators = [property({ attribute: false })];
            _emojiMenu_decorators = [query('.affine-emoji-menu')];
            __esDecorate(this, null, _onEmojiSelect_decorators, { kind: "accessor", name: "onEmojiSelect", static: false, private: false, access: { has: obj => "onEmojiSelect" in obj, get: obj => obj.onEmojiSelect, set: (obj, value) => { obj.onEmojiSelect = value; } }, metadata: _metadata }, _onEmojiSelect_initializers, _onEmojiSelect_extraInitializers);
            __esDecorate(this, null, _theme_decorators, { kind: "accessor", name: "theme", static: false, private: false, access: { has: obj => "theme" in obj, get: obj => obj.theme, set: (obj, value) => { obj.theme = value; } }, metadata: _metadata }, _theme_initializers, _theme_extraInitializers);
            __esDecorate(this, null, _emojiMenu_decorators, { kind: "accessor", name: "emojiMenu", static: false, private: false, access: { has: obj => "emojiMenu" in obj, get: obj => obj.emojiMenu, set: (obj, value) => { obj.emojiMenu = value; } }, metadata: _metadata }, _emojiMenu_initializers, _emojiMenu_extraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        firstUpdated(props) {
            const result = super.firstUpdated(props);
            const picker = new Picker({
                data,
                onEmojiSelect: this.onEmojiSelect,
                autoFocus: true,
                theme: this.theme,
            });
            this.emojiMenu.append(picker);
            return result;
        }
        accessor onEmojiSelect = __runInitializers(this, _onEmojiSelect_initializers, () => { });
        accessor theme = (__runInitializers(this, _onEmojiSelect_extraInitializers), __runInitializers(this, _theme_initializers, 'light'));
        accessor emojiMenu = (__runInitializers(this, _theme_extraInitializers), __runInitializers(this, _emojiMenu_initializers, void 0));
        render() {
            return html `<div class="affine-emoji-menu"></div>`;
        }
        constructor() {
            super(...arguments);
            __runInitializers(this, _emojiMenu_extraInitializers);
        }
    };
})();
export { EmojiMenu };
//# sourceMappingURL=emoji-menu.js.map