import { unsafeCSSVarV2 } from '@blocksuite/affine-shared/theme';
import { css } from 'lit';
export const styles = css `
  :host {
    display: block;
    touch-action: none;
  }

  :host([disabled]) {
    opacity: 0.5;
    pointer-events: none;
  }

  .slider-container {
    width: var(--width);
    height: 24px;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    position: relative;
    cursor: default;
  }

  :host([vertical]) .slider-container {
    width: 17.5px;
    height: var(--height, 200px);
    flex-direction: column;
    justify-content: space-between;
    align-items: normal;
  }

  .point-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--item-size);
    height: var(--item-size);
    z-index: 1;
    position: relative;
    background-color: white;
    padding: 3px;
    border: 1px solid ${unsafeCSSVarV2('layer/insideBorder/border')};
    border-radius: 50%;
    width: var(--circle-size, var(--item-icon-size));
    height: var(--circle-size, var(--item-icon-size));
  }

  .point-circle {
    background-color: transparent;
    border-radius: 50%;
    width: var(--circle-size, var(--item-icon-size));
    height: var(--circle-size, var(--item-icon-size));
  }

  .point-button[data-selected] .point-circle {
    background-color: #60B7E1;
  }

  .bottom-line {
    position: absolute;
    height: 1px;
    width: calc(100% - var(--item-size));
    left: calc(var(--item-size) / 2);
    top: 50%;
    transform: translateY(-50%);
    background-color: ${unsafeCSSVarV2('layer/insideBorder/border')};
    z-index: 0;
  }

  :host([vertical]) .bottom-line {
    width: 1px;
    height: calc(100% - var(--item-size));
    left: 50%;
    top: calc(var(--item-size) / 2);
    transform: translateX(-50%);
  }
`;
//# sourceMappingURL=styles.js.map