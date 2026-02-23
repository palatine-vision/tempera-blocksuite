import { DefaultTool } from '@blocksuite/affine-block-surface';
import { ThemeProvider } from '@blocksuite/affine-shared/services';
import { EdgelessToolbarToolMixin } from '@blocksuite/affine-widget-edgeless-toolbar';
import { css, html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { EraserTool } from '../../../eraser-tool';
import { EdgelessEraserDarkIcon, EdgelessEraserLightIcon } from './icons.js';
export class EdgelessEraserToolButton extends EdgelessToolbarToolMixin(LitElement) {
    constructor() {
        super(...arguments);
        this.enableActiveBackground = true;
        this.type = EraserTool;
    }
    static { this.styles = css `
    :host {
      box-sizing: border-box;
    }
    .edgeless-eraser-button {
      display: block;
      width: 100%;
      height: 100%;
    }
    .eraser-button {
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
      width: 40px;
      height: 40px;
      border-radius: 8px;
      transition: background 0.2s ease;
      color: var(--affine-icon-color);
    }
    .eraser-button svg {
      transition: opacity 0.2s ease;
    }
    .eraser-button:hover svg path {
      /* fill: white;
      stroke: white; */
      border-radius: 8px;
    }
    .eraser-button.active {
      background: #0EA5E9;
    }
    .eraser-button.active svg path {
      fill: white;
      stroke: white;
    }
  `; }
    firstUpdated() {
        this.disposables.add(this.edgeless.bindHotKey({
            Escape: () => {
                if (this.edgelessTool.toolType === EraserTool) {
                    this.setEdgelessTool(DefaultTool);
                }
            },
        }, { global: true }));
    }
    render() {
        const type = this.edgelessTool?.toolType;
        const active = type === EraserTool;
        const appTheme = this.edgeless.std.get(ThemeProvider).app$.value;
        const icon = appTheme === 'dark' ? EdgelessEraserDarkIcon : EdgelessEraserLightIcon;
        return html `
      <edgeless-toolbar-button
        class="edgeless-eraser-button"
        .tooltip=${html `<affine-tooltip-content-with-shortcut
          data-tip="${'Ластик'}"
          data-shortcut="${'E'}"
        ></affine-tooltip-content-with-shortcut>`}
        .tooltipOffset=${4}
        .active=${active}
        @click=${() => this.setEdgelessTool(EraserTool)}
      >
        <div class=${classMap({ 'eraser-button': true, active })}>
          ${icon}
        </div>
      </edgeless-toolbar-button>
    `;
    }
}
//# sourceMappingURL=eraser-tool-button.js.map