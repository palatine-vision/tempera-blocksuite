import { BRUSH_LINE_WIDTHS, LineWidth } from '@blocksuite/affine-model';
import { WithDisposable } from '@blocksuite/global/lit';
import { css, html, LitElement, type PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';

import type { SliderSelectEvent } from '../slider';

export class EdgelessLineWidthPanel extends WithDisposable(LitElement) {
  static override styles = css`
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
  `;
  private _onSelect(lineWidth: number) {
    this.dispatchEvent(
      new CustomEvent('select', {
        detail: lineWidth,
        bubbles: true,
        composed: true,
        cancelable: true,
      })
    );
  }

  override willUpdate(changedProperties: PropertyValues<this>) {
    if (changedProperties.has('horizontal')) {
      if (this.horizontal) {
        this.setAttribute('horizontal', '');
      } else {
        this.removeAttribute('horizontal');
      }
    }
  }

  override render() {
    const isHorizontal = this.horizontal;
    return html`<affine-slider
      ?disabled=${this.disabled}
      .range=${{ points: isHorizontal ? [...this.lineWidths] : [...this.lineWidths].reverse() }}
      .value=${this.selectedSize}
      .tooltip=${this.hasTooltip ? 'Толщина' : undefined}
      .sliderStyle=${isHorizontal
        ? { vertical: false, height: this.config.height || '24px', width: this.config.width || '200px' }
        : { vertical: true, height: this.config.height || '350px', width: this.config.width || '24px' }}
      @select=${(e: SliderSelectEvent) => {
        e.stopPropagation();
        this._onSelect(e.detail.value);
      }}
    ></affine-slider>`;
  }

  @property({ attribute: false })
  accessor disabled = false;

  @property({ attribute: false })
  accessor hasTooltip = true;

  @property({ attribute: true, type: Boolean })
  accessor horizontal = false;

  @property({ attribute: false })
  accessor lineWidths: number[] = BRUSH_LINE_WIDTHS;

  @property({ attribute: false })
  accessor selectedSize: number = LineWidth.Two;

  @property({ attribute: false })
  accessor config: Partial<{
    height?: string;
    width?: string;
  }> = {};
}

declare global {
  interface HTMLElementTagNameMap {
    'edgeless-line-width-panel': EdgelessLineWidthPanel;
  }
}
