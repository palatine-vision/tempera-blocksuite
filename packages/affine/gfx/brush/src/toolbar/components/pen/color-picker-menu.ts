import { DefaultTheme } from '@blocksuite/affine-model';
import type { ColorEvent } from '@blocksuite/affine-shared/utils';
import { EdgelessToolbarToolMixin } from '@blocksuite/affine-widget-edgeless-toolbar';
import { SignalWatcher } from '@blocksuite/global/lit';
import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

export class EdgelessColorPickerMenu extends EdgelessToolbarToolMixin(
  SignalWatcher(LitElement)
) {
  static override styles = css`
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
  `;

  override type = [];

  @property({ attribute: false })
  accessor color!: string;

  @property({ attribute: false })
  accessor onPick!: (e: ColorEvent) => void;

  private _handleColorSelect = (e: ColorEvent) => {
    if (this.onPick) {
      this.onPick(e);
    }
  };

  override render() {
    return html`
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
}

