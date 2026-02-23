import { on, once } from '@blocksuite/affine-shared/utils';
import { clamp } from '@blocksuite/global/gfx';
import { WithDisposable } from '@blocksuite/global/lit';
import { PropTypes, requiredProperties } from '@blocksuite/std';
import { html, LitElement, nothing, type PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import { repeat } from 'lit/directives/repeat.js';

import { styles } from './styles';
import type { SliderRange, SliderSelectEvent, SliderStyle } from './types';
import { isDiscreteRange } from './utils';

const defaultSliderStyle: SliderStyle = {
  width: '100%',
  itemSize: 16,
  itemIconSize: 8,
  dragHandleSize: 14,
};

@requiredProperties({
  range: PropTypes.of(isDiscreteRange),
})
export class Slider extends WithDisposable(LitElement) {
  static override styles = styles;

  @property({ attribute: false })
  accessor value: number = 0;

  @property({ attribute: true, type: Boolean })
  accessor disabled = false;

  @property({ attribute: false })
  accessor tooltip: string | undefined = undefined;

  @property({ attribute: false })
  accessor range!: SliderRange;

  @property({ attribute: false })
  accessor sliderStyle: Partial<SliderStyle> | undefined = defaultSliderStyle;

  private get _sliderStyle(): SliderStyle {
    return {
      ...defaultSliderStyle,
      ...this.sliderStyle,
    };
  }

  private _onSelect(value: number) {
    this.dispatchEvent(
      new CustomEvent('select', {
        detail: { value },
        bubbles: true,
        composed: true,
      }) satisfies SliderSelectEvent
    );
  }

  private _updateLineWidthPanelByDragHandlePosition(pos: number) {
    // Calculate the selected size based on the drag handle position.
    // Need to select the nearest size.

    const {
      _sliderStyle: { itemSize, vertical },
    } = this;

    const rect = this.getBoundingClientRect();
    const dimension = vertical ? rect.height : rect.width;

    const { points } = this.range;
    const count = points.length;

    const targetDimension = dimension - itemSize;
    const halfItemSize = itemSize / 2;

    // For vertical mode, invert the position (top = max value, bottom = min value)
    const adjustedPos = vertical ? dimension - pos : pos;

    // Find the nearest point
    let nearestIndex = 0;
    let minDistance = Infinity;

    points.forEach((_, n) => {
      const center = halfItemSize + (n / (count - 1)) * targetDimension;
      const distance = Math.abs(adjustedPos - center);
      if (distance < minDistance) {
        minDistance = distance;
        nearestIndex = n;
      }
    });

    const selectedSize = points[nearestIndex];
    if (selectedSize === undefined) return;

    this._onSelect(selectedSize);
  }

  private readonly _getDragHandlePosition = (e: PointerEvent) => {
    const {
      _sliderStyle: { vertical },
    } = this;
    const rect = this.getBoundingClientRect();
    const dimension = vertical ? rect.height : rect.width;
    const pos = vertical ? e.offsetY : e.offsetX;
    return clamp(pos, 0, dimension);
  };

  private readonly _onPointerDown = (e: PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    this._onPointerMove(e);

    const dispose = on(this, 'pointermove', this._onPointerMove);
    this._disposables.add(once(this, 'pointerup', dispose));
    this._disposables.add(once(this, 'pointerleave', dispose));
  };

  private readonly _onPointerMove = (e: PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const pos = this._getDragHandlePosition(e);

    this._updateLineWidthPanelByDragHandlePosition(pos);
  };

  override connectedCallback() {
    super.connectedCallback();

    this._disposables.addFromEvent(this, 'pointerdown', this._onPointerDown);
    this._disposables.addFromEvent(this, 'click', e => {
      e.stopPropagation();
    });
  }

  override willUpdate(changedProperties: PropertyValues<this>) {
    const { style } = this;
    if (changedProperties.has('sliderStyle')) {
      const {
        _sliderStyle: { width, height, itemSize, itemIconSize, dragHandleSize, vertical },
      } = this;
      style.setProperty('--width', width);
      if (height) {
        style.setProperty('--height', height);
      }
      style.setProperty('--item-size', `${itemSize}px`);
      style.setProperty('--item-icon-size', `${itemIconSize}px`);
      style.setProperty('--drag-handle-size', `${dragHandleSize}px`);
      if (vertical) {
        this.setAttribute('vertical', '');
      } else {
        this.removeAttribute('vertical');
      }
    }
    if (changedProperties.has('range')) {
      style.setProperty('--count', `${this.range.points.length}`);
    }
    if (changedProperties.has('value')) {
      const {
        _sliderStyle: { vertical },
      } = this;
      const index = this.range.points.findIndex(p => p === this.value);
      // For vertical mode, invert the cursor position (top = max index, bottom = 0)
      const cursorIndex = vertical && index >= 0
        ? this.range.points.length - 1 - index
        : index;
      style.setProperty('--cursor', `${cursorIndex}`);
    }
  }

  override render() {
    const {
      _sliderStyle: { vertical },
    } = this;
    const displayPoints = vertical ? [...this.range.points].reverse() : this.range.points;
    const count = displayPoints.length;

    return html`<div class="slider-container">
      <div class="bottom-line"></div>
      ${repeat(
        displayPoints,
        w => w,
        (w, n) => {
          const originalIndex = vertical ? this.range.points.length - 1 - n : n;
          const isSelected = vertical
            ? this.range.points[originalIndex] <= this.value
            : w <= this.value;
          const size = 8 + (n / (count - 1)) * 8;
          return html`<div
            class="point-button"
            aria-label=${w}
            data-index=${originalIndex}
            ?data-selected=${isSelected}
            style="--circle-size: ${size}px;"
          >
            <div class="point-circle"></div>
          </div>`;
        }
      )}
      ${this.tooltip
        ? html`<affine-tooltip .offset=${8}>${this.tooltip}</affine-tooltip>`
        : nothing}
    </div>`;
  }
}
