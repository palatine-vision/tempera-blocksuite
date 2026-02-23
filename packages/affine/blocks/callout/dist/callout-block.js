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
import { CaptionedBlockComponent } from '@blocksuite/affine-components/caption';
import { createLitPortal } from '@blocksuite/affine-components/portal';
import { DefaultInlineManagerExtension } from '@blocksuite/affine-inline-preset';
import { EDGELESS_TOP_CONTENTEDITABLE_SELECTOR } from '@blocksuite/affine-shared/consts';
import { DocModeProvider, ThemeProvider, } from '@blocksuite/affine-shared/services';
import { unsafeCSSVarV2 } from '@blocksuite/affine-shared/theme';
import { flip, offset } from '@floating-ui/dom';
import { css, html } from 'lit';
import { query } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';
let CalloutBlockComponent = (() => {
    let _classSuper = CaptionedBlockComponent;
    let __emojiButton_decorators;
    let __emojiButton_initializers = [];
    let __emojiButton_extraInitializers = [];
    return class CalloutBlockComponent extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            __emojiButton_decorators = [query('.affine-callout-emoji')];
            __esDecorate(this, null, __emojiButton_decorators, { kind: "accessor", name: "_emojiButton", static: false, private: false, access: { has: obj => "_emojiButton" in obj, get: obj => obj._emojiButton, set: (obj, value) => { obj._emojiButton = value; } }, metadata: _metadata }, __emojiButton_initializers, __emojiButton_extraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        static { this.styles = css `
    :host {
      display: block;
      margin: 8px 0;
    }

    .affine-callout-block-container {
      display: flex;
      padding: 5px 10px;
      border-radius: 8px;
      background-color: ${unsafeCSSVarV2('block/callout/background/grey')};
    }

    .affine-callout-emoji-container {
      margin-right: 10px;
      margin-top: 14px;
      user-select: none;
      font-size: 1.2em;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .affine-callout-emoji:hover {
      cursor: pointer;
      opacity: 0.7;
    }

    .affine-callout-children {
      flex: 1;
      min-width: 0;
      padding-left: 10px;
    }
  `; }
        get attributeRenderer() {
            return this.inlineManager.getRenderer();
        }
        get attributesSchema() {
            return this.inlineManager.getSchema();
        }
        get embedChecker() {
            return this.inlineManager.embedChecker;
        }
        get inlineManager() {
            return this.std.get(DefaultInlineManagerExtension.identifier);
        }
        #_emojiButton_accessor_storage;
        get _emojiButton() { return this.#_emojiButton_accessor_storage; }
        set _emojiButton(value) { this.#_emojiButton_accessor_storage = value; }
        get topContenteditableElement() {
            if (this.std.get(DocModeProvider).getEditorMode() === 'edgeless') {
                return this.closest(EDGELESS_TOP_CONTENTEDITABLE_SELECTOR);
            }
            return this.rootComponent;
        }
        renderBlock() {
            const emoji = this.model.props.emoji$.value;
            return html `
      <div class="affine-callout-block-container">
        <div
          @click=${this._toggleEmojiMenu}
          contenteditable="false"
          class="affine-callout-emoji-container"
          style=${styleMap({
                display: emoji.length === 0 ? 'none' : undefined,
            })}
        >
          <span class="affine-callout-emoji">${emoji}</span>
        </div>
        <div class="affine-callout-children">
          ${this.renderChildren(this.model)}
        </div>
      </div>
    `;
        }
        constructor() {
            super(...arguments);
            this._emojiMenuAbortController = null;
            this._toggleEmojiMenu = () => {
                if (this._emojiMenuAbortController) {
                    this._emojiMenuAbortController.abort();
                }
                this._emojiMenuAbortController = new AbortController();
                const theme = this.std.get(ThemeProvider).theme$.value;
                createLitPortal({
                    template: html `<affine-emoji-menu
        .theme=${theme}
        .onEmojiSelect=${(data) => {
                        this.model.props.emoji = data.native;
                    }}
      ></affine-emoji-menu>`,
                    portalStyles: {
                        zIndex: 'var(--affine-z-index-popover)',
                    },
                    container: this.host,
                    computePosition: {
                        referenceElement: this._emojiButton,
                        placement: 'bottom-start',
                        middleware: [flip(), offset(4)],
                        autoUpdate: { animationFrame: true },
                    },
                    abortController: this._emojiMenuAbortController,
                    closeOnClickAway: true,
                });
            };
            this.#_emojiButton_accessor_storage = __runInitializers(this, __emojiButton_initializers, void 0);
            __runInitializers(this, __emojiButton_extraInitializers);
        }
    };
})();
export { CalloutBlockComponent };
//# sourceMappingURL=callout-block.js.map