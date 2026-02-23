import { DefaultTool } from '@blocksuite/affine-block-surface';
import { QuickToolMixin } from '@blocksuite/affine-widget-edgeless-toolbar';
import { HandIcon } from '@blocksuite/icons/lit';
import { effect } from '@preact/signals-core';
import { css, html, LitElement } from 'lit';
import { query } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';

import { PanTool } from '../tools';
const IconButtonSvg = html`${unsafeHTML(`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.526 21.7498C8.269 21.7498 8.00702 21.7108 7.74902 21.6318C6.70102 21.3088 5.98897 20.3928 5.93597 19.2998L5.25299 5.2368C5.19799 4.0968 5.79902 3.06982 6.82202 2.55782C7.85102 2.04282 9.03898 2.1768 9.92498 2.9088L20.812 11.8978C21.658 12.5968 21.965 13.7138 21.594 14.7448C21.222 15.7798 20.269 16.4488 19.166 16.4488H15.256C14.345 16.4488 13.475 16.8808 12.928 17.6048L10.571 20.7228C10.072 21.3848 9.318 21.7498 8.526 21.7498ZM6.75097 5.16481L7.43402 19.2278C7.46802 19.9228 8.02198 20.1468 8.19098 20.1988C8.54298 20.3068 9.038 20.2638 9.375 19.8188L11.732 16.6998C12.561 15.6028 13.878 14.9478 15.256 14.9478H19.166C19.727 14.9478 20.059 14.5808 20.183 14.2368C20.243 14.0718 20.395 13.4978 19.857 13.0538L8.96997 4.0648C8.54197 3.7118 7.99002 3.64881 7.49402 3.89781C7.00302 4.14481 6.72497 4.61781 6.75097 5.16481Z" fill="currentColor"/>
</svg>
`)}`;
export class EdgelessDefaultToolButton extends QuickToolMixin(LitElement) {
  static override styles = css`
    :host {
      scrollbar-width: none;
      -ms-overflow-style: none;
      overflow: visible;
    }

    :host::-webkit-scrollbar {
      display: none;
      width: 0;
      height: 0;
      background: transparent;
    }

    :host * {
      scrollbar-width: none;
      -ms-overflow-style: none;
      overflow: visible;
    }

    :host *::-webkit-scrollbar {
      display: none;
      width: 0;
      height: 0;
      background: transparent;
    }

    .current-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 8px;
      color: var(--affine-icon-color);
    }
    .current-icon > svg {
      display: block;
      width: 24px;
      height: 24px;
    }
    .current-icon.active {
      background: #0EA5E9;
    }
    .current-icon.active > svg path {
      fill: white;
    }
    .current-icon.active ::slotted(svg),
    .current-icon.active svg {
      color: white;
    }
    .current-icon.active ::slotted(svg) path,
    .current-icon.active svg path {
      fill: white;
      stroke: white;
    }
  `;

  override type = [DefaultTool, PanTool];

  private _changeTool() {
    if (this.toolbar.activePopper) {
      // click manually always closes the popper
      this.toolbar.activePopper.dispose();
    }
    const type = this.edgelessTool?.toolType?.toolName;
    if (type !== 'default' && type !== 'pan') {
      if (localStorage.defaultTool === 'default') {
        this.setEdgelessTool(DefaultTool);
      } else if (localStorage.defaultTool === 'pan') {
        this.setEdgelessTool(PanTool, { panning: false });
      }
      return;
    }
    this._fadeOut();
    // wait for animation to finish
    setTimeout(() => {
      if (type === 'default') {
        this.setEdgelessTool(PanTool, { panning: false });
      } else if (type === 'pan') {
        this.setEdgelessTool(DefaultTool);
      }
      this._fadeIn();
    }, 100);
  }

  private _fadeIn() {
    this.currentIcon.style.opacity = '1';
    this.currentIcon.style.transform = `translateY(0px)`;
  }

  private _fadeOut() {
    this.currentIcon.style.opacity = '0';
    this.currentIcon.style.transform = `translateY(-5px)`;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!localStorage.defaultTool) {
      localStorage.defaultTool = 'default';
    }
    this.disposables.add(
      effect(() => {
        const tool = this.gfx.tool.currentToolName$.value;
        if (tool === 'default' || tool === 'pan') {
          localStorage.defaultTool = tool;
        }
      })
    );
  }

  override render() {
    const type = this.edgelessTool?.toolType?.toolName;
    const { active } = this;
    const tipInfo =
      type === 'pan'
        ? { tip: 'Рука', shortcut: 'H' }
        : { tip: 'Выделение', shortcut: 'V' };
    return html`
      <edgeless-tool-icon-button
        class="edgeless-default-button ${type}"
        .tooltip=${html`<affine-tooltip-content-with-shortcut
          data-tip="${tipInfo.tip}"
          data-shortcut="${tipInfo.shortcut}"
        ></affine-tooltip-content-with-shortcut>`}
        .tooltipOffset=${17}
        .active=${active}
        .iconContainerPadding=${6}
        .iconSize=${'24px'}
        @click=${this._changeTool}
      >
        <div class=${classMap({ 'current-icon': true, active })}>
          ${localStorage.defaultTool === 'default' ? IconButtonSvg : HandIcon()}
        </div>
      </edgeless-tool-icon-button>
    `;
  }

  @query('.current-icon')
  accessor currentIcon!: HTMLInputElement;
}
