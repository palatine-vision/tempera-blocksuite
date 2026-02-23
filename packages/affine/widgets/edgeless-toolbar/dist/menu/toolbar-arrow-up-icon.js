import { ArrowDownSmallIcon } from '@blocksuite/icons/lit';
import { ShadowlessElement } from '@blocksuite/std';
import { css, html } from 'lit';
export class ToolbarArrowUpIcon extends ShadowlessElement {
    static { this.styles = css `
    .arrow-up-icon {
      position: absolute;
      right: -13px;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #312E81;
    }
    .arrow-up-icon svg {
      width: 12px;
      height: 12px;
      color: #312E81;
    }
  `; }
    render() {
        return html `<span class="arrow-up-icon"> ${ArrowDownSmallIcon()} </span>`;
    }
}
//# sourceMappingURL=toolbar-arrow-up-icon.js.map