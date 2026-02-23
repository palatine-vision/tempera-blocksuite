import { css, html, LitElement } from 'lit';
import { EdgelessToolbarToolMixin } from '@blocksuite/affine-widget-edgeless-toolbar';
import { DefaultTool } from '@blocksuite/affine-block-surface';
import { SeniorToolExtension } from '@blocksuite/affine-widget-edgeless-toolbar';

const IconButtonSvg = html`<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M16.9999 12.5C17.1629 12.5 17.3214 12.5531 17.4515 12.6513C17.5816 12.7495 17.6762 12.8873 17.7209 13.044L18.5339 15.89C18.709 16.5029 19.0374 17.0611 19.4881 17.5118C19.9388 17.9626 20.497 18.2909 21.1099 18.466L23.9559 19.279C24.1125 19.3239 24.2503 19.4185 24.3483 19.5486C24.4464 19.6786 24.4994 19.8371 24.4994 20C24.4994 20.1629 24.4464 20.3214 24.3483 20.4514C24.2503 20.5815 24.1125 20.6761 23.9559 20.721L21.1099 21.534C20.497 21.7091 19.9388 22.0374 19.4881 22.4882C19.0374 22.9389 18.709 23.4971 18.5339 24.11L17.7209 26.956C17.6761 27.1126 17.5815 27.2503 17.4514 27.3484C17.3213 27.4464 17.1628 27.4995 16.9999 27.4995C16.8371 27.4995 16.6786 27.4464 16.5485 27.3484C16.4184 27.2503 16.3238 27.1126 16.2789 26.956L15.4659 24.11C15.2909 23.4971 14.9625 22.9389 14.5118 22.4882C14.061 22.0374 13.5029 21.7091 12.8899 21.534L10.0439 20.721C9.88735 20.6761 9.74962 20.5815 9.65157 20.4514C9.55352 20.3214 9.50049 20.1629 9.50049 20C9.50049 19.8371 9.55352 19.6786 9.65157 19.5486C9.74962 19.4185 9.88735 19.3239 10.0439 19.279L12.8899 18.466C13.5029 18.2909 14.061 17.9626 14.5118 17.5118C14.9625 17.0611 15.2909 16.5029 15.4659 15.89L16.2789 13.044C16.3237 12.8873 16.4183 12.7495 16.5484 12.6513C16.6785 12.5531 16.837 12.5 16.9999 12.5ZM25.9999 9.5C26.1673 9.49991 26.3298 9.55576 26.4617 9.65869C26.5936 9.76161 26.6873 9.90569 26.7279 10.068L26.9859 11.104C27.2219 12.044 27.9559 12.778 28.8959 13.014L29.9319 13.272C30.0946 13.3123 30.239 13.4059 30.3423 13.5378C30.4455 13.6697 30.5016 13.8325 30.5016 14C30.5016 14.1675 30.4455 14.3303 30.3423 14.4622C30.239 14.5941 30.0946 14.6877 29.9319 14.728L28.8959 14.986C27.9559 15.222 27.2219 15.956 26.9859 16.896L26.7279 17.932C26.6877 18.0946 26.5941 18.2391 26.4621 18.3423C26.3302 18.4456 26.1675 18.5017 25.9999 18.5017C25.8324 18.5017 25.6697 18.4456 25.5377 18.3423C25.4058 18.2391 25.3122 18.0946 25.2719 17.932L25.0139 16.896C24.8986 16.4344 24.6599 16.0129 24.3235 15.6765C23.987 15.3401 23.5655 15.1014 23.1039 14.986L22.0679 14.728C21.9053 14.6877 21.7609 14.5941 21.6576 14.4622C21.5544 14.3303 21.4983 14.1675 21.4983 14C21.4983 13.8325 21.5544 13.6697 21.6576 13.5378C21.7609 13.4059 21.9053 13.3123 22.0679 13.272L23.1039 13.014C23.5655 12.8986 23.987 12.6599 24.3235 12.3235C24.6599 11.9871 24.8986 11.5656 25.0139 11.104L25.2719 10.068C25.3125 9.90569 25.4063 9.76161 25.5382 9.65869C25.6701 9.55576 25.8326 9.49991 25.9999 9.5ZM24.4999 23C24.6575 22.9999 24.811 23.0494 24.9388 23.1415C25.0666 23.2336 25.1622 23.3636 25.2119 23.513L25.6059 24.696C25.7559 25.143 26.1059 25.495 26.5539 25.644L27.7369 26.039C27.8859 26.089 28.0154 26.1845 28.1071 26.3121C28.1989 26.4397 28.2482 26.5929 28.2482 26.75C28.2482 26.9071 28.1989 27.0603 28.1071 27.1879C28.0154 27.3155 27.8859 27.411 27.7369 27.461L26.5539 27.856C26.1069 28.006 25.7549 28.356 25.6059 28.804L25.2109 29.987C25.1609 30.136 25.0654 30.2655 24.9378 30.3572C24.8103 30.4489 24.6571 30.4983 24.4999 30.4983C24.3428 30.4983 24.1896 30.4489 24.0621 30.3572C23.9345 30.2655 23.839 30.136 23.7889 29.987L23.3939 28.804C23.3203 28.5833 23.1963 28.3827 23.0318 28.2182C22.8672 28.0537 22.6667 27.9297 22.4459 27.856L21.2629 27.461C21.114 27.411 20.9845 27.3155 20.8927 27.1879C20.801 27.0603 20.7516 26.9071 20.7516 26.75C20.7516 26.5929 20.801 26.4397 20.8927 26.3121C20.9845 26.1845 21.114 26.089 21.2629 26.039L22.4459 25.644C22.8929 25.494 23.2449 25.144 23.3939 24.696L23.7889 23.513C23.8387 23.3637 23.9341 23.2339 24.0617 23.1418C24.1893 23.0497 24.3426 23.0001 24.4999 23Z" fill="currentColor"/>
</svg>`;

class AiToolButton extends EdgelessToolbarToolMixin(LitElement) {
  override type = DefaultTool;
  private widgetElement: HTMLElement | null = null;

  static override styles = css`
    :host {
      display: inline-block;
      width: 100%;
      height: 100%;
      position: relative;
    }
    button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      padding: 0;
      border-radius: 8px;
      border: none;
      background: transparent;
      cursor: pointer;
      transition: background 0.2s ease;
      font-weight: bold;
      gap: 8px;
      color: var(--affine-icon-color);
    }

    button:hover {
      background: var(--affine-hover-color);
    }

    button:active {
      background: #0EA5E9;
    }

    img {
      width: 24px;
      height: 24px;
    }

    .ai-modal-textarea {
      scrollbar-width: thin;
      scrollbar-color: #cbd5e1 transparent;
    }

    .ai-modal-textarea::-webkit-scrollbar {
      width: 10px;
    }

    .ai-modal-textarea::-webkit-scrollbar-track {
      background: transparent;
      border-radius: 12px;
    }

    .ai-modal-textarea::-webkit-scrollbar-thumb {
      background: #cbd5e1;
      border-radius: 12px;
      border: 2px solid transparent;
      background-clip: padding-box;
    }

    .ai-modal-textarea::-webkit-scrollbar-thumb:hover {
      background: #94a3b8;
      background-clip: padding-box;
    }

`;

  private getOrCreateWidget() {
    if (!this.widgetElement) {
      this.widgetElement = document.createElement('ai-modal-widget');
      if (this.widgetElement && 'setStd' in this.widgetElement) {
        (this.widgetElement as any).setStd(this.edgeless.std);
      }
      if (this.widgetElement && 'setEdgeless' in this.widgetElement) {
        (this.widgetElement as any).setEdgeless(this.edgeless);
      }
      if (!document.body.contains(this.widgetElement)) {
        document.body.appendChild(this.widgetElement);
      }
    }
    return this.widgetElement;
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    if (this.widgetElement && 'open' in this.widgetElement) {
      (this.widgetElement as any).open = false;
    }
  }

  private openModal() {
    const widget = this.getOrCreateWidget();
    if (widget && 'open' in widget) {
      (widget as any).open();
    }
  }

  override render() {
    return html`
    <edgeless-toolbar-button
      class="edgeless-note-button"
      .active=${this.active}
      .tooltip=${this.popper
        ? ''
        : html`<affine-tooltip-content-with-shortcut
            data-tip="${'ИИ генератор'}"
            data-shortcut="${'G'}"
          ></affine-tooltip-content-with-shortcut>`}
      .tooltipOffset=${5}
    >
      <button @click=${() => this.openModal()}>${IconButtonSvg}</button>
      </edgeless-toolbar-button>
    `;
  }
}

customElements.define('ai-tool-button', AiToolButton);

export const AiSeniorTool = SeniorToolExtension('ai', ({ block }) => {
  return {
    name: 'AI Generator',
    content: html`
      <ai-tool-button .edgeless=${block}></ai-tool-button>
    `,
    enable: true,
  };
});
