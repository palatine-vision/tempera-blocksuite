import { QuickToolMixin } from '@blocksuite/affine-widget-edgeless-toolbar';
import { css, html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { FrameTool } from '../frame-tool';
// const IconButtonSvg = html`${unsafeHTML(`<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
// <path fill-rule="evenodd" clip-rule="evenodd" d="M19.3917 11.4236C19.4243 11.1871 19.3617 10.9474 19.2175 10.7571C19.0734 10.5668 18.8596 10.4416 18.6231 10.409C18.3866 10.3764 18.1469 10.439 17.9566 10.5832C17.7663 10.7273 17.6411 10.9411 17.6085 11.1776L17.0541 15.2H13.0377C12.799 15.2 12.5701 15.2948 12.4013 15.4636C12.2325 15.6324 12.1377 15.8613 12.1377 16.1C12.1377 16.3387 12.2325 16.5676 12.4013 16.7364C12.5701 16.9052 12.799 17 13.0377 17H16.8057L15.9777 23H11.9625C11.7238 23 11.4949 23.0948 11.3261 23.2636C11.1573 23.4324 11.0625 23.6613 11.0625 23.9C11.0625 24.1387 11.1573 24.3676 11.3261 24.5364C11.4949 24.7052 11.7238 24.8 11.9625 24.8H15.7305L15.2085 28.5776C15.1759 28.8141 15.2385 29.0538 15.3827 29.2441C15.5268 29.4344 15.7406 29.5596 15.9771 29.5922C16.2136 29.6248 16.4533 29.5622 16.6436 29.418C16.8339 29.2739 16.9591 29.0601 16.9917 28.8236L17.5461 24.8H21.1293L20.6085 28.5776C20.5759 28.8141 20.6385 29.0538 20.7827 29.2441C20.9268 29.4344 21.1406 29.5596 21.3771 29.5922C21.6136 29.6248 21.8533 29.5622 22.0436 29.418C22.2339 29.2739 22.3591 29.0601 22.3917 28.8236L22.9473 24.8H26.9625C27.2012 24.8 27.4301 24.7052 27.5989 24.5364C27.7677 24.3676 27.8625 24.1387 27.8625 23.9C27.8625 23.6613 27.7677 23.4324 27.5989 23.2636C27.4301 23.0948 27.2012 23 26.9625 23H23.1945L24.0225 17H28.0377C28.2764 17 28.5053 16.9052 28.6741 16.7364C28.8429 16.5676 28.9377 16.3387 28.9377 16.1C28.9377 15.8613 28.8429 15.6324 28.6741 15.4636C28.5053 15.2948 28.2764 15.2 28.0377 15.2H24.2697L24.7917 11.4236C24.8243 11.1871 24.7617 10.9474 24.6175 10.7571C24.4734 10.5668 24.2596 10.4416 24.0231 10.409C23.7866 10.3764 23.5469 10.439 23.3566 10.5832C23.1663 10.7273 23.0411 10.9411 23.0085 11.1776L22.4541 15.2H18.8709L19.3917 11.4236ZM18.6225 17L17.7945 23H21.3777L22.2057 17H18.6225Z" fill="#0F172A"/>
// </svg>
// `)}`;
const IconButtonSvg = html `${unsafeHTML(`<svg width="40" height="40" viewBox="-7 -7 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3 10.6154V18.9231C3 20.0702 3.92987 21 5.07692 21H18.9231C20.0702 21 21 20.0702 21 18.9231V5.07692C21 3.92987 20.0702 3 18.9231 3H16.1538" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
<path d="M12 3H3.69231C3.30996 3 3 3.30996 3 3.69231V6.46154C3 6.84389 3.30996 7.15385 3.69231 7.15385H12C12.3823 7.15385 12.6923 6.84389 12.6923 6.46154V3.69231C12.6923 3.30996 12.3823 3 12 3Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
</svg>
`)}`;
export class EdgelessFrameToolButton extends QuickToolMixin(LitElement) {
    constructor() {
        super(...arguments);
        this.type = FrameTool;
    }
    static { this.styles = css `
    :host {
      display: flex;
    }
    .frame-icon-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 8px;
      transition: background 0.2s ease;
      color: var(--affine-icon-color);
    }
    .frame-icon-wrapper > svg {
      display: block;
      width: 40px;
      height: 40px;
      transition: fill 0.2s ease;
    }
    .frame-icon-wrapper.active {
      background: #0EA5E9;
      color: white;
    }
    .frame-icon-wrapper.active > svg path {
      /* fill: white; */
    }
  `; }
    _toggleFrameMenu() {
        if (this.tryDisposePopper())
            return;
        const menu = this.createPopper('edgeless-frame-menu', this);
        menu.element.edgeless = this.edgeless;
    }
    render() {
        const type = this.edgelessTool?.toolType?.toolName;
        const active = type === 'frame';
        return html `
      <edgeless-tool-icon-button
        class="edgeless-frame-button"
        .tooltip=${this.popper
            ? ''
            : html `<affine-tooltip-content-with-shortcut
              data-tip="${'Холст'}"
              data-shortcut="${'F'}"
            ></affine-tooltip-content-with-shortcut>`}
        .tooltipOffset=${17}
        .iconSize=${'24px'}
        .active=${active}
        .iconContainerPadding=${6}
        @click=${() => {
            // don't update tool before toggling menu
            this._toggleFrameMenu();
            this.setEdgelessTool(FrameTool);
        }}
      >
        <div class=${classMap({ 'frame-icon-wrapper': true, active })}>
          ${IconButtonSvg}
        </div>
        <!-- <toolbar-arrow-up-icon></toolbar-arrow-up-icon> -->
      </edgeless-tool-icon-button>
    `;
    }
}
//# sourceMappingURL=frame-tool-button.js.map