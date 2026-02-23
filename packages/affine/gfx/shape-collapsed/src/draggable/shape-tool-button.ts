import { type ShapeName, ShapeType } from '@blocksuite/affine-model';
import { EdgelessToolbarToolMixin } from '@blocksuite/affine-widget-edgeless-toolbar';
import { SignalWatcher } from '@blocksuite/global/lit';
import { css, html, LitElement, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { when } from 'lit/directives/when.js';

import { ShapeTool } from '../shape-tool.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { styleMap } from 'lit/directives/style-map.js';

const ShapeIcon = html`${unsafeHTML(`<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M25.625 10.25H14.375C11.715 10.25 10.25 11.715 10.25 14.375V25.625C10.25 28.285 11.715 29.75 14.375 29.75H25.625C28.285 29.75 29.75 28.285 29.75 25.625V14.375C29.75 11.715 28.285 10.25 25.625 10.25ZM28.25 25.625C28.25 27.465 27.465 28.25 25.625 28.25H14.375C12.535 28.25 11.75 27.465 11.75 25.625V14.375C11.75 12.535 12.535 11.75 14.375 11.75H25.625C27.465 11.75 28.25 12.535 28.25 14.375V25.625Z" fill="currentColor"/>
</svg>`)}`;

export class EdgelessShapeToolButton extends EdgelessToolbarToolMixin(
  SignalWatcher(LitElement)
) {
  static override styles = css`
    :host {
      box-sizing: border-box;
    }
    .edgeless-shape-button {
      display: block;
      width: 100%;
      height: 100%;
    }
    .shape-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 8px;
      color: var(--affine-icon-color);
      transition: color 0.2s ease, transform 0.2s ease, background 0.2s ease;
    }
    .shape-wrapper svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    .edgeless-shape-button:hover .shape-wrapper svg {
      transform: scale(1.1);
    }
    .shape-wrapper.active {
      color: white;
      background: #0EA5E9;
    }
    .shape-wrapper.active svg {
      color: white;
      transform: scale(1.1);
    }
  `;

  override type = ShapeTool;

  private _toggleMenu() {
    if (this.tryDisposePopper()) return;

    if (!this.active) {
      this.setEdgelessTool(this.type, {
        shapeName: ShapeType.Rect,
      });
    }

    this.createPopper('edgeless-shape-menu', this, {
      leftOffsetAbsolute: '0px',
      setProps: ele => {
        ele.edgeless = this.edgeless;
        ele.onChange = (shapeName: ShapeName) => {
          this.setEdgelessTool(this.type, {
            shapeName,
          });
          this._updateOverlay();
        };
      },
    });
  }

  private _updateOverlay() {
    const controller = this.gfx.tool.currentTool$.peek();
    if (controller instanceof ShapeTool) {
      controller.createOverlay();
    }
  }

  override render() {
    const { active } = this;

    return html`
      <edgeless-toolbar-button
        class="edgeless-shape-button"
        .tooltip=${when(
          this.popper,
          () => nothing,
          () =>
            html`<affine-tooltip-content-with-shortcut
              data-tip="${'Фигура'}"
              data-shortcut="${'S'}"
            ></affine-tooltip-content-with-shortcut>`
        )}
        .tooltipOffset=${4}
        .active=${active}
        .withHover=${true}
        @click=${() => this._toggleMenu()}
      >
        <div style=${styleMap({ fill: active ? 'white' : '#0EA5E9' })}
        class=${classMap({ 'shape-wrapper': true, active })}>
          ${ShapeIcon}
        </div>
        <!-- <toolbar-arrow-up-icon></toolbar-arrow-up-icon> -->
      </edgeless-toolbar-button>
    `;
  }
}
