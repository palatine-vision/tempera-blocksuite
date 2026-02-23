import { DefaultTool, EdgelessCRUDIdentifier, } from '@blocksuite/affine-block-surface';
import { EditPropsStore } from '@blocksuite/affine-shared/services';
import { EdgelessToolbarToolMixin } from '@blocksuite/affine-widget-edgeless-toolbar';
import { SignalWatcher } from '@blocksuite/global/lit';
import { css, html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { importMindmap } from './utils/import-mindmap.js';
const IconButtonSvg = html `${unsafeHTML(`<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M25.625 10.25H14.375C11.715 10.25 10.25 11.715 10.25 14.375V25.625C10.25 28.285 11.715 29.75 14.375 29.75H25.625C28.285 29.75 29.75 28.285 29.75 25.625V14.375C29.75 11.715 28.285 10.25 25.625 10.25ZM28.25 25.625C28.25 27.465 27.465 28.25 25.625 28.25H14.375C12.535 28.25 11.75 27.465 11.75 25.625V14.375C11.75 12.535 12.535 11.75 14.375 11.75H25.625C27.465 11.75 28.25 12.535 28.25 14.375V25.625Z" fill="currentColor"/>
</svg>`)}`;
export class EdgelessMindmapToolButton extends EdgelessToolbarToolMixin(SignalWatcher(LitElement)) {
    constructor() {
        super(...arguments);
        this.enableActiveBackground = true;
        // Пустой массив означает, что кнопка никогда не будет активна на основе типа инструмента
        // Активность определяется только наличием открытого меню (this.popper !== null)
        this.type = [];
    }
    static { this.styles = css `
    :host {
      box-sizing: border-box;
    }
    .edgeless-mindmap-button {
      display: block;
      width: 100%;
      height: 100%;
    }
    .mindmap-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 8px;
      color: var(--affine-icon-color);
      transition: color 0.2s ease, transform 0.2s ease, background 0.2s ease;
      cursor: pointer;
      color: #312E81;
    }
    .mindmap-wrapper svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    .edgeless-mindmap-button:hover .mindmap-wrapper svg {
      /* color: white;
      fill: white; */
      transform: scale(1.1);
    }
    .mindmap-wrapper.active {
      color: white;
      background: #0EA5E9;
    }
    .mindmap-wrapper.active svg {
      color: white;
      transform: scale(1.1);
    }
  `; }
    get crud() {
        return this.edgeless.std.get(EdgelessCRUDIdentifier);
    }
    _toggleMenu() {
        if (this.popper) {
            this.popper.dispose();
            this.requestUpdate();
            return;
        }
        const menu = this.createPopper('edgeless-mindmap-menu', this, {
            // rightOffset: '50%',
            leftOffsetAbsolute: '-100px',
            onDispose: () => {
                // Принудительно обновляем компонент при закрытии меню
                this.requestUpdate();
            },
        });
        Object.assign(menu.element, {
            edgeless: this.edgeless,
            onActiveStyleChange: (style) => {
                this.edgeless.std.get(EditPropsStore).recordLastProps('mindmap', {
                    style,
                });
            },
            onImportMindMap: (bound) => {
                return importMindmap(bound).then(mindmap => {
                    const id = this.crud.addElement('mindmap', {
                        children: mindmap,
                        layoutType: mindmap?.layoutType === 'left' ? 1 : 0,
                    });
                    if (!id)
                        return;
                    const element = this.crud.getElementById(id);
                    this.tryDisposePopper();
                    this.setEdgelessTool(DefaultTool);
                    this.gfx.selection.set({
                        elements: [element.tree.id],
                        editing: false,
                    });
                });
            },
        });
    }
    render() {
        // Кнопка активна только когда открыто меню, а не когда активен DefaultTool
        const isActive = this.popper !== null;
        return html `<edgeless-toolbar-button
      class="edgeless-mindmap-button"
      .tooltip=${this.popper
            ? ''
            : html `<affine-tooltip-content-with-shortcut
            data-tip="${'Другие'}"
            data-shortcut="${''}"
          ></affine-tooltip-content-with-shortcut>`}
      .tooltipOffset=${4}
      .active=${isActive}
      .withHover=${true}
      @click=${() => this._toggleMenu()}
    >
      <div
        class=${classMap({ 'mindmap-wrapper': true, active: isActive })}
      >
        ${IconButtonSvg}
      </div>
      <toolbar-arrow-up-icon></toolbar-arrow-up-icon>
    </edgeless-toolbar-button>`;
    }
}
//# sourceMappingURL=mindmap-tool-button.js.map