import { keepColor } from '@blocksuite/affine-components/color-picker';
import { EditPropsStore, ThemeProvider, } from '@blocksuite/affine-shared/services';
import { EdgelessToolbarToolMixin } from '@blocksuite/affine-widget-edgeless-toolbar';
import { SignalWatcher } from '@blocksuite/global/lit';
import { computed, signal } from '@preact/signals-core';
import { css, html, LitElement, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';
import { when } from 'lit/directives/when.js';
import { BrushTool } from '../../../brush-tool';
import { HighlighterTool } from '../../../highlighter-tool';
import { penIconMap, penInfoMap } from './consts';
export class EdgelessPenToolButton extends EdgelessToolbarToolMixin(SignalWatcher(LitElement)) {
    constructor() {
        super(...arguments);
        this.colors$ = computed(() => {
            const theme = this.themeProvider.theme$.value;
            const brush = this.settings.lastProps$.value.brush.color;
            const highlighter = this.settings.lastProps$.value.highlighter.color;
            return {
                brush: keepColor(this.themeProvider.generateColorProperty(brush, undefined, theme)),
                highlighter: keepColor(this.themeProvider.generateColorProperty(highlighter, undefined, theme)),
            };
        });
        this.color$ = computed(() => {
            const pen = this.pen$.value;
            return this.colors$.value[pen];
        });
        this.lineWidths$ = computed(() => {
            const brush = this.settings.lastProps$.value.brush.lineWidth;
            const highlighter = this.settings.lastProps$.value.highlighter.lineWidth;
            return {
                brush,
                highlighter,
            };
        });
        this.lineWidth$ = computed(() => {
            const pen = this.pen$.value;
            return this.lineWidths$.value[pen];
        });
        this.penIconMap$ = computed(() => {
            const theme = this.themeProvider.app$.value;
            return penIconMap[theme];
        });
        this.penIcon$ = computed(() => {
            const pen = this.pen$.value;
            return this.penIconMap$.value[pen];
        });
        this.penInfo$ = computed(() => {
            const type = this.pen$.value;
            return {
                ...penInfoMap[type],
                type: this.pen$.value,
                icon: this.penIcon$.value,
                color: this.color$.value,
                lineWidth: this.lineWidth$.value,
            };
        });
        this.pen$ = signal('brush');
        this.enableActiveBackground = true;
        this.type = [BrushTool, HighlighterTool];
    }
    static { this.styles = css `
    :host {
      box-sizing: border-box;
    }
    .edgeless-pen-button {
      display: block;
      width: 100%;
      height: 100%;
      }
    .pen-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 8px;
      color: var(--affine-icon-color);
      transition: color 0.2s ease, transform 0.2s ease, background 0.2s ease;
    }
    .pen-wrapper svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    .edgeless-pen-button:hover .pen-wrapper svg {
      /* color: white;
      fill: white; */
      transform: scale(1.1);
    }
    .pen-wrapper.active {
      color: white;
      background: #0EA5E9;
    }
    .pen-wrapper.active svg {
      color: white;
      transform: scale(1.1);
    }
  `; }
    get themeProvider() {
        return this.edgeless.std.get(ThemeProvider);
    }
    get settings() {
        return this.edgeless.std.get(EditPropsStore);
    }
    firstUpdated() {
        this.disposables.add(this.gfx.tool.currentToolName$.subscribe(name => {
            const tool = this.type.find(t => t.toolName === name);
            if (!tool) {
                this.tryDisposePopper();
                return;
            }
            if (tool.toolName !== this.pen$.peek()) {
                this.pen$.value = tool.toolName;
            }
            if (this.active)
                return;
            this._togglePenMenu();
        }));
    }
    _togglePenMenu() {
        if (this.tryDisposePopper())
            return;
        const setPenByType = (pen) => {
            if (pen === 'brush') {
                this.setEdgelessTool(BrushTool);
            }
            else {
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
            penIconMap$: this.penIconMap$,
            pen$: this.pen$,
            penInfo$: this.penInfo$,
            edgeless: this.edgeless,
            onChange: (props) => {
                const pen = this.pen$.peek();
                this.edgeless.std.get(EditPropsStore).recordLastProps(pen, props);
                setPenByType(pen);
            },
        });
    }
    render() {
        const { active, penInfo$: { value: { type, color, icon, tip, shortcut }, }, } = this;
        return html `
      <edgeless-toolbar-button
        class="edgeless-pen-button"
        data-drawing-tool="${type}"
        .tooltip=${when(this.popper, () => nothing, () => html `<affine-tooltip-content-with-shortcut
              data-tip="${tip}"
              data-shortcut="${shortcut}"
            ></affine-tooltip-content-with-shortcut>`)}
        .tooltipOffset=${4}
        .active=${active}
        .withHover=${true}
        @click=${() => this._togglePenMenu()}
      >
        <div
          style=${styleMap({ fill: active ? 'white' : color })}
          class=${classMap({ 'pen-wrapper': true, active })}
        >
          ${icon}
        </div>
          <!-- <toolbar-arrow-up-icon></toolbar-arrow-up-icon> -->
      </edgeless-toolbar-button>
    `;
    }
}
//# sourceMappingURL=pen-tool-button.js.map