import type { Color, ColorScheme, Palette } from '@blocksuite/affine-model';
import { DefaultTheme, resolveColor } from '@blocksuite/affine-model';
import { ColorEvent } from '@blocksuite/affine-shared/utils';
import { css, html, LitElement, type PropertyValues } from 'lit';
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
export function getIconIndexForColor(paletteKey: string, index: number): number {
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

  const colorMap: Record<string, number> = {
    // Medium colors (most common in short palettes)
    'MediumRed': 8,      // Red → SVG 8 (#FF143B)
    'Red': 8,
    'MediumOrange': 7,   // Orange → SVG 7 (#FF840A)
    'Orange': 7,
    'MediumYellow': 6,   // Yellow → SVG 6 (#FFD217)
    'Yellow': 6,
    'MediumGreen': 5,    // Green → SVG 5 (#00BF00)
    'Green': 5,
    'MediumBlue': 4,     // Blue → SVG 4 (#69D1FF)
    'Blue': 4,
    'MediumPurple': 3,   // Purple → SVG 3 (#7351E7)
    'Purple': 3,
    'MediumMagenta': 2,  // Magenta → SVG 2 (#FB62AD)
    'Magenta': 2,
    'MediumGrey': 10,    // Grey → SVG 10 (#E4E4E7)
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
    'Black': 1,         // Black → SVG 1 (черный fill)
    'White': 0,         // White → SVG 0 (белый fill)
    'Transparent': 0,   // Transparent → SVG 0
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
function findPaletteKeyForColor(
  color: string,
  palettes: readonly Palette[],
  theme: ColorScheme
): string | null {
  const resolvedColor = resolveColor(color, theme);
  for (const palette of palettes) {
    const paletteResolved = resolveColor(palette.value, theme);
    if (isEqual(paletteResolved, resolvedColor)) {
      return palette.key;
    }
  }
  return null;
}

export class EdgelessColorButton extends LitElement {
  static override styles = css`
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
  `;

  get preprocessColor() {
    const value = resolveColor(this.color, this.theme);
    return value.startsWith('--') ? `var(${value})` : value;
  }

  override render() {
    const { label, preprocessColor, hollowCircle, iconIndex } = this;
    // Use ColorPickerIcon if iconIndex is provided, otherwise use AdditionIcon
    if (!!hollowCircle) {
      return html`<div class="color-unit" aria-label=${ifDefined(label)}>
        ${AdditionIcon(preprocessColor, true)}
      </div>`;
    }

    const icon = iconIndex !== undefined && iconIndex !== null
      ? ColorPickerIcon(iconIndex, 24, 24)
      : AdditionIcon(preprocessColor, !!hollowCircle);
    return html`<div class="color-unit" aria-label=${ifDefined(label)}>
      ${icon}
    </div>`;
  }

  @property({ attribute: true, type: Boolean })
  accessor active: boolean = false;

  @property({ attribute: false })
  accessor color!: Color;

  @property({ attribute: false })
  accessor hollowCircle: boolean = false;

  @property({ attribute: false })
  accessor label: string | undefined = undefined;

  @property({ attribute: false })
  accessor theme!: ColorScheme;

  @property({ attribute: false })
  accessor iconIndex: number | undefined = undefined;
}

export class EdgelessColorPanel extends LitElement {
  static override styles = css`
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
  `;

  select(palette: Palette) {
    this.dispatchEvent(
      new ColorEvent('select', {
        detail: palette,
        bubbles: true,
        composed: true,
        cancelable: true,
      })
    );
  }

  get resolvedValue() {
    return this.value && resolveColor(this.value, this.theme);
  }

  override willUpdate(changedProperties: PropertyValues<this>) {
    if (changedProperties.has('columns')) {
      if (this.columns) {
        this.style.setProperty('--columns', this.columns.toString());
      } else {
        this.style.removeProperty('--columns');
      }
    }
  }

  override render() {
    return html`
      ${repeat(
        this.palettes,
        palette => palette.key,
        (palette, index) => {
          const resolvedColor = resolveColor(palette.value, this.theme);
          const activated = isEqual(resolvedColor, this.resolvedValue);
          // Map each palette color to its corresponding SVG icon index (0-9)
          const iconIndex = getIconIndexForColor(palette.key, index);
          return html`<edgeless-color-button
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
        }
      )}
      <slot name="custom"></slot>
    `;
  }

  @property({ attribute: false })
  accessor hasTransparent: boolean = true;

  @property({ attribute: false })
  accessor hollowCircle = false;

  @property({ type: Array })
  accessor palettes: readonly Palette[] = DefaultTheme.Palettes;

  @property({ attribute: false })
  accessor theme!: ColorScheme;

  @property({ attribute: false })
  accessor value: Color | null = null;

  @property({ attribute: false })
  accessor columns: number | undefined = undefined;
}

export class EdgelessTextColorIcon extends LitElement {
  static override styles = css`
    :host {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 20px;
      height: 20px;
    }
  `;

  get preprocessColor() {
    const color = this.color;
    return color.startsWith('--') ? `var(${color})` : color;
  }

  get iconIndex(): number {
    // If palettes are provided, find the matching palette key and get its SVG index
    if (this.palettes && this.theme) {
      const paletteKey = findPaletteKeyForColor(
        this.color,
        this.palettes,
        this.theme
      );
      if (paletteKey) {
        return getIconIndexForColor(paletteKey, 0);
      }
    }
    // Fallback to default iconIndex property or 0
    return this._iconIndex ?? 0;
  }

  override render() {
    return ColorPickerIcon(this.iconIndex, 20, 20);
  }

  @property({ attribute: false })
  accessor color!: string;

  @property({ attribute: false })
  accessor _iconIndex: number | undefined = undefined;

  @property({ attribute: false })
  accessor palettes: readonly Palette[] | undefined = undefined;

  @property({ attribute: false })
  accessor theme: ColorScheme | undefined = undefined;
}
