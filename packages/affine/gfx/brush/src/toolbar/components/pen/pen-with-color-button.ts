import {
  adjustColorAlpha,
  keepColor,
} from '@blocksuite/affine-components/color-picker';
import {
  EditPropsStore,
  ThemeProvider,
} from '@blocksuite/affine-shared/services';
import type { ColorEvent } from '@blocksuite/affine-shared/utils';
import { EdgelessToolbarToolMixin } from '@blocksuite/affine-widget-edgeless-toolbar';
import { SignalWatcher } from '@blocksuite/global/lit';
import { computed, signal } from '@preact/signals-core';
import { css, html, LitElement, nothing } from 'lit';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { when } from 'lit/directives/when.js';
import { state } from 'lit/decorators.js';

import { BrushTool } from '../../../brush-tool';
import { HighlighterTool } from '../../../highlighter-tool';
import { penInfoMap } from './consts';
import type { Pen } from './types';

const IconButtonSvg = html`${unsafeHTML(`<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M28.9441 13.2841L26.7161 11.056C26.1951 10.536 25.5441 10.249 24.7681 10.25C24.0321 10.251 23.341 10.5391 22.823 11.0601L10.469 23.471C10.328 23.6119 10.25 23.802 10.25 24V29C10.25 29.414 10.586 29.75 11 29.75H16C16.198 29.75 16.3891 29.671 16.5291 29.532L28.9399 17.177C29.4609 16.658 29.749 15.9671 29.75 15.2321C29.751 14.4961 29.4651 13.8041 28.9441 13.2841ZM15.6899 28.25H11.75V24.3101L20.7429 15.276L24.7251 19.257L15.6899 28.25ZM27.8821 16.114L25.7881 18.199L21.801 14.213L23.886 12.118C24.122 11.881 24.436 11.751 24.771 11.75H24.772C25.106 11.75 25.42 11.88 25.657 12.116L27.885 14.344C28.121 14.581 28.251 14.895 28.251 15.23C28.25 15.564 28.1191 15.878 27.8821 16.114Z" fill="#312E81"/>
</svg>`)}`;

const ChevronDownIcon = html`${unsafeHTML(`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`)}`;

export class EdgelessPenWithColorButton extends EdgelessToolbarToolMixin(
  SignalWatcher(LitElement)
) {
  static override styles = css`
    :host {
      display: flex;
      height: 100%;
      align-items: center;
      gap: 4px;
      position: relative;
    }

    .pen-button-wrapper {
      display: flex;
      align-items: center;
      height: 100%;
    }

    .edgeless-pen-button {
      height: 100%;
    }

    .pen-icon-wrapper {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--affine-icon-color);
      transition: color 0.2s ease, transform 0.2s ease;
    }

    .edgeless-pen-button:hover .pen-icon-wrapper,
    .edgeless-pen-button[data-active] .pen-icon-wrapper {
      color: var(--affine-primary-color);
      transform: scale(1.05);
    }

    .pen-icon-wrapper svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    .color-dropdown-button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      cursor: pointer;
      border-radius: 4px;
      color: var(--affine-icon-color);
      transition: background-color 0.2s ease, color 0.2s ease;
      position: relative;
    }

    .color-dropdown-button:hover {
      background-color: var(--affine-hover-color);
    }

    .color-dropdown-button[data-active] {
      background-color: var(--affine-primary-color);
      color: var(--affine-white);
    }

    .color-dropdown-button svg {
      width: 12px;
      height: 12px;
    }

    edgeless-color-picker-menu {
      position: absolute;
      right: calc(100% + 8px);
      top: 0;
      z-index: 1000;
      display: none;
    }

    edgeless-color-picker-menu[data-show] {
      display: flex;
    }
  `;

  get themeProvider() {
    return this.edgeless.std.get(ThemeProvider);
  }

  get settings() {
    return this.edgeless.std.get(EditPropsStore);
  }

  private readonly colors$ = computed(() => {
    const theme = this.themeProvider.theme$.value;
    const brush = this.settings.lastProps$.value.brush.color;
    const highlighter = this.settings.lastProps$.value.highlighter.color;
    return {
      brush: keepColor(
        this.themeProvider.generateColorProperty(brush, undefined, theme)
      ),
      highlighter: keepColor(
        this.themeProvider.generateColorProperty(highlighter, undefined, theme)
      ),
    };
  });

  private readonly color$ = computed(() => {
    const pen = this.pen$.value;
    return this.colors$.value[pen];
  });

  private readonly pen$ = signal<Pen>('brush');

  override enableActiveBackground = true;

  override type = [BrushTool, HighlighterTool];

  override firstUpdated() {
    this.disposables.add(
      this.gfx.tool.currentToolName$.subscribe(name => {
        const tool = this.type.find(t => t.toolName === name);
        if (!tool) {
          this.tryDisposePopper();
          return;
        }

        if (tool.toolName !== this.pen$.peek()) {
          this.pen$.value = tool.toolName as Pen;
        }

        if (this.active) return;
      })
    );
  }

  private _togglePenMenu() {
    if (this.tryDisposePopper()) return;
    const setPenByType = (pen: Pen) => {
      if (pen === 'brush') {
        this.setEdgelessTool(BrushTool);
      } else {
        this.setEdgelessTool(HighlighterTool);
      }
    };
    if (!this.active) {
      const pen = this.pen$.peek();
      setPenByType(pen);
    }
    const menu = this.createPopper('edgeless-pen-menu', this);
    Object.assign(menu.element, {
      colors$: this.colors$,
      penIconMap$: computed(() => ({})),
      pen$: this.pen$,
      penInfo$: computed(() => ({
        ...penInfoMap[this.pen$.value],
        type: this.pen$.value,
        color: this.color$.value,
      })),
      edgeless: this.edgeless,
      onChange: (props: Record<string, unknown>) => {
        const pen = this.pen$.peek();
        this.edgeless.std.get(EditPropsStore).recordLastProps(pen, props);
        setPenByType(pen);
      },
    });
  }

  @state()
  accessor _colorPickerOpen = false;

  private _toggleColorPicker() {
    this._colorPickerOpen = !this._colorPickerOpen;
  }

  private _handleColorPick(e: ColorEvent) {
    let color = e.detail.value;
    if (this.pen$.peek() === 'highlighter') {
      color = adjustColorAlpha(color, 0.3);
    }
    const pen = this.pen$.peek();
    this.edgeless.std.get(EditPropsStore).recordLastProps(pen, { color });
    this._colorPickerOpen = false;
    this.requestUpdate();
  }

  override render() {
    const { active } = this;

    return html`
      <div class="pen-button-wrapper">
        <edgeless-toolbar-button
          class="edgeless-pen-button"
          data-drawing-tool="${this.pen$.value}"
          .tooltip=${when(
            this.popper,
            () => nothing,
            () =>
              html`<affine-tooltip-content-with-shortcut
                data-tip="${penInfoMap[this.pen$.value].tip}"
                data-shortcut="${penInfoMap[this.pen$.value].shortcut}"
              ></affine-tooltip-content-with-shortcut>`
          )}
          .tooltipOffset=${4}
          .active=${active}
          .withHover=${true}
          @click=${() => this._togglePenMenu()}
        >
          <div class="pen-icon-wrapper">${IconButtonSvg}</div>
        </edgeless-toolbar-button>
      </div>
      <div
        class="color-dropdown-button"
        ?data-active=${this._colorPickerOpen}
        @click=${(e: MouseEvent) => {
          e.stopPropagation();
          this._toggleColorPicker();
        }}
      >
        ${ChevronDownIcon}
      </div>
      <edgeless-color-picker-menu
        ?data-show=${this._colorPickerOpen}
        .color=${this.color$.value}
        .theme=${this.themeProvider.theme$.value}
        .onPick=${this._handleColorPick}
      ></edgeless-color-picker-menu>
    `;
  }
}

