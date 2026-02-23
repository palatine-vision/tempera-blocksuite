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
import { BRUSH_LINE_WIDTHS, LineWidth } from '@blocksuite/affine-model';
import { WithDisposable } from '@blocksuite/global/lit';
import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
let EdgelessLineWidthPanel = (() => {
    let _classSuper = WithDisposable(LitElement);
    let _disabled_decorators;
    let _disabled_initializers = [];
    let _disabled_extraInitializers = [];
    let _hasTooltip_decorators;
    let _hasTooltip_initializers = [];
    let _hasTooltip_extraInitializers = [];
    let _horizontal_decorators;
    let _horizontal_initializers = [];
    let _horizontal_extraInitializers = [];
    let _lineWidths_decorators;
    let _lineWidths_initializers = [];
    let _lineWidths_extraInitializers = [];
    let _selectedSize_decorators;
    let _selectedSize_initializers = [];
    let _selectedSize_extraInitializers = [];
    let _config_decorators;
    let _config_initializers = [];
    let _config_extraInitializers = [];
    return class EdgelessLineWidthPanel extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _disabled_decorators = [property({ attribute: false })];
            _hasTooltip_decorators = [property({ attribute: false })];
            _horizontal_decorators = [property({ attribute: true, type: Boolean })];
            _lineWidths_decorators = [property({ attribute: false })];
            _selectedSize_decorators = [property({ attribute: false })];
            _config_decorators = [property({ attribute: false })];
            __esDecorate(this, null, _disabled_decorators, { kind: "accessor", name: "disabled", static: false, private: false, access: { has: obj => "disabled" in obj, get: obj => obj.disabled, set: (obj, value) => { obj.disabled = value; } }, metadata: _metadata }, _disabled_initializers, _disabled_extraInitializers);
            __esDecorate(this, null, _hasTooltip_decorators, { kind: "accessor", name: "hasTooltip", static: false, private: false, access: { has: obj => "hasTooltip" in obj, get: obj => obj.hasTooltip, set: (obj, value) => { obj.hasTooltip = value; } }, metadata: _metadata }, _hasTooltip_initializers, _hasTooltip_extraInitializers);
            __esDecorate(this, null, _horizontal_decorators, { kind: "accessor", name: "horizontal", static: false, private: false, access: { has: obj => "horizontal" in obj, get: obj => obj.horizontal, set: (obj, value) => { obj.horizontal = value; } }, metadata: _metadata }, _horizontal_initializers, _horizontal_extraInitializers);
            __esDecorate(this, null, _lineWidths_decorators, { kind: "accessor", name: "lineWidths", static: false, private: false, access: { has: obj => "lineWidths" in obj, get: obj => obj.lineWidths, set: (obj, value) => { obj.lineWidths = value; } }, metadata: _metadata }, _lineWidths_initializers, _lineWidths_extraInitializers);
            __esDecorate(this, null, _selectedSize_decorators, { kind: "accessor", name: "selectedSize", static: false, private: false, access: { has: obj => "selectedSize" in obj, get: obj => obj.selectedSize, set: (obj, value) => { obj.selectedSize = value; } }, metadata: _metadata }, _selectedSize_initializers, _selectedSize_extraInitializers);
            __esDecorate(this, null, _config_decorators, { kind: "accessor", name: "config", static: false, private: false, access: { has: obj => "config" in obj, get: obj => obj.config, set: (obj, value) => { obj.config = value; } }, metadata: _metadata }, _config_initializers, _config_extraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        static { this.styles = css `
    :host {
      display: block;
    }

    affine-slider {
      width: 24px;
    }

    :host([horizontal]) affine-slider {
      width: 200px;
      height: 24px;
    }
  `; }
        _onSelect(lineWidth) {
            this.dispatchEvent(new CustomEvent('select', {
                detail: lineWidth,
                bubbles: true,
                composed: true,
                cancelable: true,
            }));
        }
        willUpdate(changedProperties) {
            if (changedProperties.has('horizontal')) {
                if (this.horizontal) {
                    this.setAttribute('horizontal', '');
                }
                else {
                    this.removeAttribute('horizontal');
                }
            }
        }
        render() {
            const isHorizontal = this.horizontal;
            return html `<affine-slider
      ?disabled=${this.disabled}
      .range=${{ points: isHorizontal ? [...this.lineWidths] : [...this.lineWidths].reverse() }}
      .value=${this.selectedSize}
      .tooltip=${this.hasTooltip ? 'Толщина' : undefined}
      .sliderStyle=${isHorizontal
                ? { vertical: false, height: this.config.height || '24px', width: this.config.width || '200px' }
                : { vertical: true, height: this.config.height || '350px', width: this.config.width || '24px' }}
      @select=${(e) => {
                e.stopPropagation();
                this._onSelect(e.detail.value);
            }}
    ></affine-slider>`;
        }
        accessor disabled = __runInitializers(this, _disabled_initializers, false);
        accessor hasTooltip = (__runInitializers(this, _disabled_extraInitializers), __runInitializers(this, _hasTooltip_initializers, true));
        accessor horizontal = (__runInitializers(this, _hasTooltip_extraInitializers), __runInitializers(this, _horizontal_initializers, false));
        accessor lineWidths = (__runInitializers(this, _horizontal_extraInitializers), __runInitializers(this, _lineWidths_initializers, BRUSH_LINE_WIDTHS));
        accessor selectedSize = (__runInitializers(this, _lineWidths_extraInitializers), __runInitializers(this, _selectedSize_initializers, LineWidth.Two));
        accessor config = (__runInitializers(this, _selectedSize_extraInitializers), __runInitializers(this, _config_initializers, {}));
        constructor() {
            super(...arguments);
            __runInitializers(this, _config_extraInitializers);
        }
    };
})();
export { EdgelessLineWidthPanel };
//# sourceMappingURL=line-width-panel.js.map