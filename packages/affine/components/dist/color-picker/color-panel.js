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
import { DefaultTheme, resolveColor } from '@blocksuite/affine-model';
import { ColorEvent } from '@blocksuite/affine-shared/utils';
import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { repeat } from 'lit/directives/repeat.js';
import isEqual from 'lodash-es/isEqual';
import { AdditionIcon, ColorPickerIcon } from './icons';
/**
 * Maps color palette key to SVG icon index (0-9)
 * This ensures each color uses its corresponding SVG icon
 */
export function getIconIndexForColor(paletteKey, index) {
    // Map color names to SVG indices based on actual SVG colors:
    // SVG 0: White (fill white, stroke #E4E4E7)
    // SVG 1: Black
    // SVG 10: Grey (#E4E4E7)
    // SVG 2: Magenta/Pink (#FB62AD)
    // SVG 3: Purple (#7351E7)
    // SVG 4: Light Blue (#69D1FF)
    // SVG 5: Green (#00BF00)
    // SVG 6: Yellow (#FFD217)
    // SVG 7: Orange (#FF840A)
    // SVG 8: Red (#FF143B)
    // SVG 9: Red with gradient (#FF143B + gradient)
    const colorMap = {
        // Medium colors (most common in short palettes)
        'MediumRed': 8, // Red → SVG 8 (#FF143B)
        'Red': 8,
        'MediumOrange': 7, // Orange → SVG 7 (#FF840A)
        'Orange': 7,
        'MediumYellow': 6, // Yellow → SVG 6 (#FFD217)
        'Yellow': 6,
        'MediumGreen': 5, // Green → SVG 5 (#00BF00)
        'Green': 5,
        'MediumBlue': 4, // Blue → SVG 4 (#69D1FF)
        'Blue': 4,
        'MediumPurple': 3, // Purple → SVG 3 (#7351E7)
        'Purple': 3,
        'MediumMagenta': 2, // Magenta → SVG 2 (#FB62AD)
        'Magenta': 2,
        'MediumGrey': 10, // Grey → SVG 10 (#E4E4E7)
        'Grey': 10,
        // Light colors
        'LightRed': 8,
        'LightOrange': 7,
        'LightYellow': 6,
        'LightGreen': 5,
        'LightBlue': 4,
        'LightPurple': 3,
        'LightMagenta': 2,
        'LightGrey': 10,
        // Heavy colors
        'HeavyRed': 8,
        'HeavyOrange': 7,
        'HeavyYellow': 6,
        'HeavyGreen': 5,
        'HeavyBlue': 4,
        'HeavyPurple': 3,
        'HeavyMagenta': 2,
        // Special colors - последние три в палитре (Grey, Black, White)
        'Black': 1, // Black → SVG 1 (черный fill)
        'White': 0, // White → SVG 0 (белый fill)
        'Transparent': 0, // Transparent → SVG 0
    };
    // Try to find exact match first
    if (colorMap[paletteKey] !== undefined) {
        return colorMap[paletteKey];
    }
    // Try to match by color name (case insensitive, partial match)
    // Remove prefixes (Light, Medium, Heavy) and match base color name
    const keyLower = paletteKey.toLowerCase();
    const baseKey = keyLower
        .replace(/^(light|medium|heavy)/, '')
        .trim();
    for (const [colorName, svgIndex] of Object.entries(colorMap)) {
        const colorNameLower = colorName.toLowerCase().replace(/^(light|medium|heavy)/, '');
        if (baseKey === colorNameLower || keyLower.includes(colorNameLower)) {
            return svgIndex;
        }
    }
    // Fallback: use index modulo 10 to cycle through SVGs
    return index % 10;
}
/**
 * Finds the palette key for a given color value by searching through palettes
 */
function findPaletteKeyForColor(color, palettes, theme) {
    const resolvedColor = resolveColor(color, theme);
    for (const palette of palettes) {
        const paletteResolved = resolveColor(palette.value, theme);
        if (isEqual(paletteResolved, resolvedColor)) {
            return palette.key;
        }
    }
    return null;
}
let EdgelessColorButton = (() => {
    let _classSuper = LitElement;
    let _active_decorators;
    let _active_initializers = [];
    let _active_extraInitializers = [];
    let _color_decorators;
    let _color_initializers = [];
    let _color_extraInitializers = [];
    let _hollowCircle_decorators;
    let _hollowCircle_initializers = [];
    let _hollowCircle_extraInitializers = [];
    let _label_decorators;
    let _label_initializers = [];
    let _label_extraInitializers = [];
    let _theme_decorators;
    let _theme_initializers = [];
    let _theme_extraInitializers = [];
    let _iconIndex_decorators;
    let _iconIndex_initializers = [];
    let _iconIndex_extraInitializers = [];
    return class EdgelessColorButton extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _active_decorators = [property({ attribute: true, type: Boolean })];
            _color_decorators = [property({ attribute: false })];
            _hollowCircle_decorators = [property({ attribute: false })];
            _label_decorators = [property({ attribute: false })];
            _theme_decorators = [property({ attribute: false })];
            _iconIndex_decorators = [property({ attribute: false })];
            __esDecorate(this, null, _active_decorators, { kind: "accessor", name: "active", static: false, private: false, access: { has: obj => "active" in obj, get: obj => obj.active, set: (obj, value) => { obj.active = value; } }, metadata: _metadata }, _active_initializers, _active_extraInitializers);
            __esDecorate(this, null, _color_decorators, { kind: "accessor", name: "color", static: false, private: false, access: { has: obj => "color" in obj, get: obj => obj.color, set: (obj, value) => { obj.color = value; } }, metadata: _metadata }, _color_initializers, _color_extraInitializers);
            __esDecorate(this, null, _hollowCircle_decorators, { kind: "accessor", name: "hollowCircle", static: false, private: false, access: { has: obj => "hollowCircle" in obj, get: obj => obj.hollowCircle, set: (obj, value) => { obj.hollowCircle = value; } }, metadata: _metadata }, _hollowCircle_initializers, _hollowCircle_extraInitializers);
            __esDecorate(this, null, _label_decorators, { kind: "accessor", name: "label", static: false, private: false, access: { has: obj => "label" in obj, get: obj => obj.label, set: (obj, value) => { obj.label = value; } }, metadata: _metadata }, _label_initializers, _label_extraInitializers);
            __esDecorate(this, null, _theme_decorators, { kind: "accessor", name: "theme", static: false, private: false, access: { has: obj => "theme" in obj, get: obj => obj.theme, set: (obj, value) => { obj.theme = value; } }, metadata: _metadata }, _theme_initializers, _theme_extraInitializers);
            __esDecorate(this, null, _iconIndex_decorators, { kind: "accessor", name: "iconIndex", static: false, private: false, access: { has: obj => "iconIndex" in obj, get: obj => obj.iconIndex, set: (obj, value) => { obj.iconIndex = value; } }, metadata: _metadata }, _iconIndex_initializers, _iconIndex_extraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        static { this.styles = css `
    :host {
      position: relative;
      width: 20px;
      height: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
    }

    .color-unit {
      position: relative;
      width: 16px;
      height: 16px;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 50%;
      box-sizing: border-box;
    }
    .color-unit svg {
      width: 20px;
      height: 20px;
      display: block;
      flex-shrink: 0;
    }
    :host .color-unit::after {
      position: absolute;
      display: block;
      content: '';
      width: 100%;
      height: 100%;
      border-radius: 50%;
      box-sizing: border-box;
      overflow: hidden;
    }

    :host(.large) {
      width: 24px;
      height: 24px;
    }
    :host(.large) .color-unit {
      width: 20px;
      height: 20px;
    }
    :host::after {
      position: absolute;
      display: block;
      content: '';
      width: 27px;
      height: 27px;
      border-radius: 50%;
      box-sizing: border-box;
      overflow: hidden;
      pointer-events: none;
    }

    :host([active])::after {
      border: 1.5px solid var(--affine-primary-color);
    }
  `; }
        get preprocessColor() {
            const value = resolveColor(this.color, this.theme);
            return value.startsWith('--') ? `var(${value})` : value;
        }
        render() {
            const { label, preprocessColor, hollowCircle, iconIndex } = this;
            // Use ColorPickerIcon if iconIndex is provided, otherwise use AdditionIcon
            if (!!hollowCircle) {
                return html `<div class="color-unit" aria-label=${ifDefined(label)}>
        ${AdditionIcon(preprocessColor, true)}
      </div>`;
            }
            const icon = iconIndex !== undefined && iconIndex !== null
                ? ColorPickerIcon(iconIndex, 24, 24)
                : AdditionIcon(preprocessColor, !!hollowCircle);
            return html `<div class="color-unit" aria-label=${ifDefined(label)}>
      ${icon}
    </div>`;
        }
        accessor active = __runInitializers(this, _active_initializers, false);
        accessor color = (__runInitializers(this, _active_extraInitializers), __runInitializers(this, _color_initializers, void 0));
        accessor hollowCircle = (__runInitializers(this, _color_extraInitializers), __runInitializers(this, _hollowCircle_initializers, false));
        accessor label = (__runInitializers(this, _hollowCircle_extraInitializers), __runInitializers(this, _label_initializers, undefined));
        accessor theme = (__runInitializers(this, _label_extraInitializers), __runInitializers(this, _theme_initializers, void 0));
        accessor iconIndex = (__runInitializers(this, _theme_extraInitializers), __runInitializers(this, _iconIndex_initializers, undefined));
        constructor() {
            super(...arguments);
            __runInitializers(this, _iconIndex_extraInitializers);
        }
    };
})();
export { EdgelessColorButton };
let EdgelessColorPanel = (() => {
    let _classSuper = LitElement;
    let _hasTransparent_decorators;
    let _hasTransparent_initializers = [];
    let _hasTransparent_extraInitializers = [];
    let _hollowCircle_decorators;
    let _hollowCircle_initializers = [];
    let _hollowCircle_extraInitializers = [];
    let _palettes_decorators;
    let _palettes_initializers = [];
    let _palettes_extraInitializers = [];
    let _theme_decorators;
    let _theme_initializers = [];
    let _theme_extraInitializers = [];
    let _value_decorators;
    let _value_initializers = [];
    let _value_extraInitializers = [];
    let _columns_decorators;
    let _columns_initializers = [];
    let _columns_extraInitializers = [];
    return class EdgelessColorPanel extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _hasTransparent_decorators = [property({ attribute: false })];
            _hollowCircle_decorators = [property({ attribute: false })];
            _palettes_decorators = [property({ type: Array })];
            _theme_decorators = [property({ attribute: false })];
            _value_decorators = [property({ attribute: false })];
            _columns_decorators = [property({ attribute: false })];
            __esDecorate(this, null, _hasTransparent_decorators, { kind: "accessor", name: "hasTransparent", static: false, private: false, access: { has: obj => "hasTransparent" in obj, get: obj => obj.hasTransparent, set: (obj, value) => { obj.hasTransparent = value; } }, metadata: _metadata }, _hasTransparent_initializers, _hasTransparent_extraInitializers);
            __esDecorate(this, null, _hollowCircle_decorators, { kind: "accessor", name: "hollowCircle", static: false, private: false, access: { has: obj => "hollowCircle" in obj, get: obj => obj.hollowCircle, set: (obj, value) => { obj.hollowCircle = value; } }, metadata: _metadata }, _hollowCircle_initializers, _hollowCircle_extraInitializers);
            __esDecorate(this, null, _palettes_decorators, { kind: "accessor", name: "palettes", static: false, private: false, access: { has: obj => "palettes" in obj, get: obj => obj.palettes, set: (obj, value) => { obj.palettes = value; } }, metadata: _metadata }, _palettes_initializers, _palettes_extraInitializers);
            __esDecorate(this, null, _theme_decorators, { kind: "accessor", name: "theme", static: false, private: false, access: { has: obj => "theme" in obj, get: obj => obj.theme, set: (obj, value) => { obj.theme = value; } }, metadata: _metadata }, _theme_initializers, _theme_extraInitializers);
            __esDecorate(this, null, _value_decorators, { kind: "accessor", name: "value", static: false, private: false, access: { has: obj => "value" in obj, get: obj => obj.value, set: (obj, value) => { obj.value = value; } }, metadata: _metadata }, _value_initializers, _value_extraInitializers);
            __esDecorate(this, null, _columns_decorators, { kind: "accessor", name: "columns", static: false, private: false, access: { has: obj => "columns" in obj, get: obj => obj.columns, set: (obj, value) => { obj.columns = value; } }, metadata: _metadata }, _columns_initializers, _columns_extraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        static { this.styles = css `
    :host {
      display: grid;
      grid-gap: 4px;
      grid-template-columns: repeat(var(--columns, 9), 1fr);
    }

    /* note */
    :host(.small) {
      grid-template-columns: repeat(var(--columns, 6), 1fr);
      grid-gap: 8px;
    }

    /* edgeless toolbar */
    :host(.one-way) {
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      padding: 0 2px;
      gap: 14px;
      box-sizing: border-box;
      background: var(--affine-background-overlay-panel-color);
    }

    :host(.one-way.small) {
      display: flex;
      gap: 4px;
      background: unset;
    }
  `; }
        select(palette) {
            this.dispatchEvent(new ColorEvent('select', {
                detail: palette,
                bubbles: true,
                composed: true,
                cancelable: true,
            }));
        }
        get resolvedValue() {
            return this.value && resolveColor(this.value, this.theme);
        }
        willUpdate(changedProperties) {
            if (changedProperties.has('columns')) {
                if (this.columns) {
                    this.style.setProperty('--columns', this.columns.toString());
                }
                else {
                    this.style.removeProperty('--columns');
                }
            }
        }
        render() {
            return html `
      ${repeat(this.palettes, palette => palette.key, (palette, index) => {
                const resolvedColor = resolveColor(palette.value, this.theme);
                const activated = isEqual(resolvedColor, this.resolvedValue);
                // Map each palette color to its corresponding SVG icon index (0-9)
                const iconIndex = getIconIndexForColor(palette.key, index);
                return html `<edgeless-color-button
            class=${classMap({ large: true })}
            .label=${palette.key}
            .color=${palette.value}
            .theme=${this.theme}
            .hollowCircle=${this.hollowCircle}
            .iconIndex=${iconIndex}
            ?active=${activated}
            @click=${() => {
                    this.select(palette);
                    this.value = resolvedColor;
                }}
          >
          </edgeless-color-button>`;
            })}
      <slot name="custom"></slot>
    `;
        }
        accessor hasTransparent = __runInitializers(this, _hasTransparent_initializers, true);
        accessor hollowCircle = (__runInitializers(this, _hasTransparent_extraInitializers), __runInitializers(this, _hollowCircle_initializers, false));
        accessor palettes = (__runInitializers(this, _hollowCircle_extraInitializers), __runInitializers(this, _palettes_initializers, DefaultTheme.Palettes));
        accessor theme = (__runInitializers(this, _palettes_extraInitializers), __runInitializers(this, _theme_initializers, void 0));
        accessor value = (__runInitializers(this, _theme_extraInitializers), __runInitializers(this, _value_initializers, null));
        accessor columns = (__runInitializers(this, _value_extraInitializers), __runInitializers(this, _columns_initializers, undefined));
        constructor() {
            super(...arguments);
            __runInitializers(this, _columns_extraInitializers);
        }
    };
})();
export { EdgelessColorPanel };
let EdgelessTextColorIcon = (() => {
    let _classSuper = LitElement;
    let _color_decorators;
    let _color_initializers = [];
    let _color_extraInitializers = [];
    let __iconIndex_decorators;
    let __iconIndex_initializers = [];
    let __iconIndex_extraInitializers = [];
    let _palettes_decorators;
    let _palettes_initializers = [];
    let _palettes_extraInitializers = [];
    let _theme_decorators;
    let _theme_initializers = [];
    let _theme_extraInitializers = [];
    return class EdgelessTextColorIcon extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _color_decorators = [property({ attribute: false })];
            __iconIndex_decorators = [property({ attribute: false })];
            _palettes_decorators = [property({ attribute: false })];
            _theme_decorators = [property({ attribute: false })];
            __esDecorate(this, null, _color_decorators, { kind: "accessor", name: "color", static: false, private: false, access: { has: obj => "color" in obj, get: obj => obj.color, set: (obj, value) => { obj.color = value; } }, metadata: _metadata }, _color_initializers, _color_extraInitializers);
            __esDecorate(this, null, __iconIndex_decorators, { kind: "accessor", name: "_iconIndex", static: false, private: false, access: { has: obj => "_iconIndex" in obj, get: obj => obj._iconIndex, set: (obj, value) => { obj._iconIndex = value; } }, metadata: _metadata }, __iconIndex_initializers, __iconIndex_extraInitializers);
            __esDecorate(this, null, _palettes_decorators, { kind: "accessor", name: "palettes", static: false, private: false, access: { has: obj => "palettes" in obj, get: obj => obj.palettes, set: (obj, value) => { obj.palettes = value; } }, metadata: _metadata }, _palettes_initializers, _palettes_extraInitializers);
            __esDecorate(this, null, _theme_decorators, { kind: "accessor", name: "theme", static: false, private: false, access: { has: obj => "theme" in obj, get: obj => obj.theme, set: (obj, value) => { obj.theme = value; } }, metadata: _metadata }, _theme_initializers, _theme_extraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        static { this.styles = css `
    :host {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 20px;
      height: 20px;
    }
  `; }
        get preprocessColor() {
            const color = this.color;
            return color.startsWith('--') ? `var(${color})` : color;
        }
        get iconIndex() {
            // If palettes are provided, find the matching palette key and get its SVG index
            if (this.palettes && this.theme) {
                const paletteKey = findPaletteKeyForColor(this.color, this.palettes, this.theme);
                if (paletteKey) {
                    return getIconIndexForColor(paletteKey, 0);
                }
            }
            // Fallback to default iconIndex property or 0
            return this._iconIndex ?? 0;
        }
        render() {
            return ColorPickerIcon(this.iconIndex, 20, 20);
        }
        accessor color = __runInitializers(this, _color_initializers, void 0);
        accessor _iconIndex = (__runInitializers(this, _color_extraInitializers), __runInitializers(this, __iconIndex_initializers, undefined));
        accessor palettes = (__runInitializers(this, __iconIndex_extraInitializers), __runInitializers(this, _palettes_initializers, undefined));
        accessor theme = (__runInitializers(this, _palettes_extraInitializers), __runInitializers(this, _theme_initializers, undefined));
        constructor() {
            super(...arguments);
            __runInitializers(this, _theme_extraInitializers);
        }
    };
})();
export { EdgelessTextColorIcon };
//# sourceMappingURL=color-panel.js.map