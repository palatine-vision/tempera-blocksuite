import { EdgelessToolbarToolMixin } from '@blocksuite/affine-widget-edgeless-toolbar';
import { SignalWatcher } from '@blocksuite/global/lit';
import { css, html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { state } from 'lit/decorators.js';

import { NoteTool, type NoteToolOption } from '../note-tool.js';

const IconButtonSvg = html`${unsafeHTML(`<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20.1851 9.25H19.8159C13.9899 9.25 9.25098 13.9889 9.25098 19.8149V20.1851C9.25098 26.0111 13.9899 30.75 19.8159 30.75C21.7469 30.75 23.563 29.998 24.929 28.632L28.6321 24.929C29.9981 23.564 30.75 21.7469 30.75 19.8149C30.75 13.9889 26.0111 9.25 20.1851 9.25ZM10.75 20.1851V19.8149C10.75 14.8159 14.8159 10.75 19.8149 10.75H20.1841C25.1831 10.75 29.249 14.8159 29.249 19.8149C29.249 20.3879 29.14 20.939 28.978 21.472H26.666C23.802 21.472 21.4719 23.802 21.4719 26.666V28.979C20.9389 29.14 20.3879 29.25 19.8149 29.25C14.8159 29.25 10.75 25.1841 10.75 20.1851ZM23.8679 27.571C23.5919 27.847 23.2909 28.09 22.9719 28.301V26.666C22.9719 24.629 24.629 22.972 26.666 22.972H28.301C28.09 23.291 27.8471 23.592 27.5701 23.868L23.8679 27.571Z" fill="currentColor"/>
</svg>`)}`;

export class EdgelessNoteSeniorButton extends EdgelessToolbarToolMixin(
  SignalWatcher(LitElement)
) {
  static override styles = css`
    :host,
    .edgeless-note-button {
      display: block;
      width: 100%;
      height: 100%;
    }
    :host * {
      box-sizing: border-box;
    }

    .note-root {
      width: 100%;
      height: 100%;
      background: transparent;
      position: relative;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .note-icon-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      border-radius: 8px;
      height: 40px;
      transition: color 0.2s ease, transform 0.2s ease;
      color: var(--affine-icon-color);
    }

    .note-root:hover .note-icon-wrapper {
      /* color: white; */
      border-radius: 8px;
    }

    .note-icon-wrapper.active {
      color: white;
      fill: white;
      background: #0EA5E9;
    }

    .note-icon-wrapper svg {
      display: block;
    }
  `;

    // @ts-expect-error because of todo
  private readonly _states = ['childFlavour', 'childType', 'tip'] as const;

  override enableActiveBackground = true;

  override type = NoteTool;

  private _toggleNoteMenu() {
    if (this.tryDisposePopper()) return;

    // @ts-expect-error because of todo
    const { edgeless, childFlavour, childType, tip } = this;

    this.setEdgelessTool(NoteTool, {
      childFlavour,
      childType,
      tip,
    });

    // TODO: removed this one, because it cost too much
    // const menu = this.createPopper('edgeless-note-menu', this);

    // Object.assign(menu.element, {
    //   edgeless,
    //   childFlavour,
    //   childType,
    //   tip,
    //   onChange: (
    //     props: Partial<{
    //       childFlavour: NoteToolOption['childFlavour'];
    //       childType: string | null;
    //       tip: string;
    //     }>
    //   ) => {
    //     this._states.forEach(key => {
    //       // oxlint-disable-next-line eqeqeq
    //       if (props[key] != undefined) {
    //         Object.assign(this, { [key]: props[key] });
    //       }
    //     });
    //     this.setEdgelessTool(NoteTool, {
    //       childFlavour: this.childFlavour,
    //       childType: this.childType,
    //       tip: this.tip,
    //     });
    //   },
    // });
  }

  override render() {
    return html`<edgeless-toolbar-button
      class="edgeless-note-button"
      .active=${this.active}
      .tooltip=${this.popper
        ? ''
        : html`<affine-tooltip-content-with-shortcut
            data-tip="${'Заметка'}"
            data-shortcut="${'N'}"
          ></affine-tooltip-content-with-shortcut>`}
      .tooltipOffset=${5}
    >
      <div class="note-root" @click=${this._toggleNoteMenu}>
        <div class=${classMap({ 'note-icon-wrapper': true, active: this.active })}>
          ${IconButtonSvg}
        </div>
      </div>
    </edgeless-toolbar-button>`;
  }

  // TODO: better to extract these states outside of component?
  @state()
  accessor childFlavour: NoteToolOption['childFlavour'] = 'affine:paragraph';

  @state()
  accessor childType = 'text';

  @state()
  accessor tip = 'Заметка';
}
