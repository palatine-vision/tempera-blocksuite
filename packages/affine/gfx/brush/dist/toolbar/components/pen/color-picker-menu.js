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
import { DefaultTheme } from '@blocksuite/affine-model';
import { EdgelessToolbarToolMixin } from '@blocksuite/affine-widget-edgeless-toolbar';
import { SignalWatcher } from '@blocksuite/global/lit';
import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
let EdgelessColorPickerMenu = (() => {
    let _classSuper = EdgelessToolbarToolMixin(SignalWatcher(LitElement));
    let _color_decorators;
    let _color_initializers = [];
    let _color_extraInitializers = [];
    let _onPick_decorators;
    let _onPick_initializers = [];
    let _onPick_extraInitializers = [];
    return class EdgelessColorPickerMenu extends _classSuper {
        constructor() {
            super(...arguments);
            this.type = [];
            this.#color_accessor_storage = __runInitializers(this, _color_initializers, void 0);
            this.#onPick_accessor_storage = (__runInitializers(this, _color_extraInitializers), __runInitializers(this, _onPick_initializers, void 0));
            this._handleColorSelect = (__runInitializers(this, _onPick_extraInitializers), (e) => {
                if (this.onPick) {
                    this.onPick(e);
                }
            });
        }
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _color_decorators = [property({ attribute: false })];
            _onPick_decorators = [property({ attribute: false })];
            __esDecorate(this, null, _color_decorators, { kind: "accessor", name: "color", static: false, private: false, access: { has: obj => "color" in obj, get: obj => obj.color, set: (obj, value) => { obj.color = value; } }, metadata: _metadata }, _color_initializers, _color_extraInitializers);
            __esDecorate(this, null, _onPick_decorators, { kind: "accessor", name: "onPick", static: false, private: false, access: { has: obj => "onPick" in obj, get: obj => obj.onPick, set: (obj, value) => { obj.onPick = value; } }, metadata: _metadata }, _onPick_initializers, _onPick_extraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        static { this.styles = css `
    :host {
      display: flex;
      flex-direction: column;
      padding: 8px;
      background: var(--affine-background-overlay-panel-color);
      border-radius: 8px;
      box-shadow: var(--affine-shadow-2);
    }

    edgeless-color-panel {
      display: grid !important;
      grid-template-columns: 1fr !important;
      grid-auto-rows: auto;
      gap: 8px !important;
      padding: 0 !important;
      background: unset !important;
    }

    edgeless-color-panel edgeless-color-button {
      width: 24px;
      height: 24px;
    }
  `; }
        #color_accessor_storage;
        get color() { return this.#color_accessor_storage; }
        set color(value) { this.#color_accessor_storage = value; }
        #onPick_accessor_storage;
        get onPick() { return this.#onPick_accessor_storage; }
        set onPick(value) { this.#onPick_accessor_storage = value; }
        render() {
            return html `
      <edgeless-color-panel
        @select=${this._handleColorSelect}
        .value=${this.color}
        .theme=${this.theme}
        .palettes=${DefaultTheme.StrokeColorShortPalettes}
        .shouldKeepColor=${true}
        .hasTransparent=${false}
        .columns=${1}
      ></edgeless-color-panel>
    `;
        }
    };
})();
export { EdgelessColorPickerMenu };
//# sourceMappingURL=color-picker-menu.js.map