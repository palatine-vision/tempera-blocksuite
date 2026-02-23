import { ConnectorMode, getConnectorModeName } from '@blocksuite/affine-model';
import { EditPropsStore } from '@blocksuite/affine-shared/services';
import { QuickToolMixin } from '@blocksuite/affine-widget-edgeless-toolbar';
import { SignalWatcher } from '@blocksuite/global/lit';
import { ConnectorEIcon, ConnectorLIcon, } from '@blocksuite/icons/lit';
import { computed } from '@preact/signals-core';
import { css, html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { ConnectorTool } from '../connector-tool';
// const IconButtonSvg = html`${unsafeHTML(`<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
// <path d="M29.6919 18.2871C29.6539 18.3791 29.599 18.462 29.53 18.531L25.53 22.531C25.384 22.677 25.192 22.751 25 22.751C24.808 22.751 24.616 22.678 24.47 22.531C24.177 22.238 24.177 21.763 24.47 21.47L27.1899 18.75H14C12.76 18.75 11.75 19.759 11.75 21V26C11.75 26.414 11.414 26.75 11 26.75C10.586 26.75 10.25 26.414 10.25 26V21C10.25 18.932 11.933 17.25 14 17.25H27.189L24.469 14.5301C24.176 14.2371 24.176 13.762 24.469 13.469C24.762 13.176 25.237 13.176 25.53 13.469L29.53 17.469C29.599 17.538 29.6539 17.6209 29.6919 17.7129C29.7679 17.8969 29.7679 18.1031 29.6919 18.2871Z" fill="#0F172A"/>
// </svg>`)}`;
const IconButtonSvg = html `${unsafeHTML(`<svg width="40" height="40" viewBox="-11 -11 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.75 7.5H15.75M15.75 7.5L9 0.75M15.75 7.5L9 14.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`)}`;
const IcomMap = {
    [ConnectorMode.Straight]: ConnectorLIcon(),
    [ConnectorMode.Orthogonal]: ConnectorEIcon(),
    [ConnectorMode.Curve]: IconButtonSvg,
};
export class EdgelessConnectorToolButton extends QuickToolMixin(SignalWatcher(LitElement)) {
    constructor() {
        super(...arguments);
        this._mode$ = computed(() => {
            return this.edgeless.std.get(EditPropsStore).lastProps$.value.connector
                .mode;
        });
        this.type = ConnectorTool;
    }
    static { this.styles = css `
    :host {
      display: flex;
    }
    .connector-icon-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 8px;
      transition: background 0.2s ease;
      color: var(--affine-icon-color);
    }
    .connector-icon-wrapper > svg {
      display: block;
      width: 40px;
      height: 40px;
      transition: fill 0.2s ease;
    }
    .connector-icon-wrapper.active {
      background: #0EA5E9;
    }
    .connector-icon-wrapper.active > svg path {
      fill: white;
    }
    .connector-icon-wrapper.active ::slotted(svg),
    .connector-icon-wrapper.active svg {
      color: white;
    }
    .connector-icon-wrapper.active ::slotted(svg) path,
    .connector-icon-wrapper.active svg path {
      fill: white;
    }
  `; }
    _toggleMenu() {
        if (this.tryDisposePopper())
            return;
        const menu = this.createPopper('edgeless-connector-menu', this);
        menu.element.edgeless = this.edgeless;
        menu.element.onChange = (props) => {
            this.edgeless.std.get(EditPropsStore).recordLastProps('connector', props);
            this.setEdgelessTool(this.type, {
                mode: this._mode$.value,
            });
        };
    }
    render() {
        const { active } = this;
        const mode = this._mode$.value;
        return html `
      <edgeless-tool-icon-button
        class="edgeless-connector-button"
        .tooltip=${this.popper
            ? ''
            : html `<affine-tooltip-content-with-shortcut
              data-tip="${getConnectorModeName(mode)}"
              data-shortcut="${'C'}"
            ></affine-tooltip-content-with-shortcut>`}
        .tooltipOffset=${17}
        .active=${active}
        .iconContainerPadding=${6}
        .iconSize=${'24px'}
        @click=${() => {
            // don't update tool before toggling menu
            this._toggleMenu();
            this.gfx.tool.setTool(ConnectorTool, {
                mode,
            });
        }}
      >
        <div class=${classMap({ 'connector-icon-wrapper': true, active })}>
          ${IcomMap[mode]}
        </div>
        <!-- <toolbar-arrow-up-icon></toolbar-arrow-up-icon> -->
      </edgeless-tool-icon-button>
    `;
    }
}
//# sourceMappingURL=connector-tool-button.js.map