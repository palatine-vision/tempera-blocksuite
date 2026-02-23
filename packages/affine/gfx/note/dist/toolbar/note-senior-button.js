var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
import { EdgelessToolbarToolMixin } from '@blocksuite/affine-widget-edgeless-toolbar';
import { SignalWatcher } from '@blocksuite/global/lit';
import { css, html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { state } from 'lit/decorators.js';
import { NoteTool } from '../note-tool.js';
const IconButtonSvg = html `${unsafeHTML(`<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20.1851 9.25H19.8159C13.9899 9.25 9.25098 13.9889 9.25098 19.8149V20.1851C9.25098 26.0111 13.9899 30.75 19.8159 30.75C21.7469 30.75 23.563 29.998 24.929 28.632L28.6321 24.929C29.9981 23.564 30.75 21.7469 30.75 19.8149C30.75 13.9889 26.0111 9.25 20.1851 9.25ZM10.75 20.1851V19.8149C10.75 14.8159 14.8159 10.75 19.8149 10.75H20.1841C25.1831 10.75 29.249 14.8159 29.249 19.8149C29.249 20.3879 29.14 20.939 28.978 21.472H26.666C23.802 21.472 21.4719 23.802 21.4719 26.666V28.979C20.9389 29.14 20.3879 29.25 19.8149 29.25C14.8159 29.25 10.75 25.1841 10.75 20.1851ZM23.8679 27.571C23.5919 27.847 23.2909 28.09 22.9719 28.301V26.666C22.9719 24.629 24.629 22.972 26.666 22.972H28.301C28.09 23.291 27.8471 23.592 27.5701 23.868L23.8679 27.571Z" fill="currentColor"/>
</svg>`)}`;
let EdgelessNoteSeniorButton = (() => {
    let _classSuper = EdgelessToolbarToolMixin(SignalWatcher(LitElement));
    let _childFlavour_decorators;
    let _childFlavour_initializers = [];
    let _childFlavour_extraInitializers = [];
    let _childType_decorators;
    let _childType_initializers = [];
    let _childType_extraInitializers = [];
    let _tip_decorators;
    let _tip_initializers = [];
    let _tip_extraInitializers = [];
    return class EdgelessNoteSeniorButton extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _childFlavour_decorators = [state()];
            _childType_decorators = [state()];
            _tip_decorators = [state()];
            __esDecorate(this, null, _childFlavour_decorators, { kind: "accessor", name: "childFlavour", static: false, private: false, access: { has: obj => "childFlavour" in obj, get: obj => obj.childFlavour, set: (obj, value) => { obj.childFlavour = value; } }, metadata: _metadata }, _childFlavour_initializers, _childFlavour_extraInitializers);
            __esDecorate(this, null, _childType_decorators, { kind: "accessor", name: "childType", static: false, private: false, access: { has: obj => "childType" in obj, get: obj => obj.childType, set: (obj, value) => { obj.childType = value; } }, metadata: _metadata }, _childType_initializers, _childType_extraInitializers);
            __esDecorate(this, null, _tip_decorators, { kind: "accessor", name: "tip", static: false, private: false, access: { has: obj => "tip" in obj, get: obj => obj.tip, set: (obj, value) => { obj.tip = value; } }, metadata: _metadata }, _tip_initializers, _tip_extraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        static { this.styles = css `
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
  `; }
        _toggleNoteMenu() {
            if (this.tryDisposePopper())
                return;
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
        render() {
            return html `<edgeless-toolbar-button
      class="edgeless-note-button"
      .active=${this.active}
      .tooltip=${this.popper
                ? ''
                : html `<affine-tooltip-content-with-shortcut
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
        #childFlavour_accessor_storage;
        // TODO: better to extract these states outside of component?
        get childFlavour() { return this.#childFlavour_accessor_storage; }
        set childFlavour(value) { this.#childFlavour_accessor_storage = value; }
        #childType_accessor_storage;
        get childType() { return this.#childType_accessor_storage; }
        set childType(value) { this.#childType_accessor_storage = value; }
        #tip_accessor_storage;
        get tip() { return this.#tip_accessor_storage; }
        set tip(value) { this.#tip_accessor_storage = value; }
        constructor() {
            super(...arguments);
            // @ts-expect-error because of todo
            this._states = ['childFlavour', 'childType', 'tip'];
            this.enableActiveBackground = true;
            this.type = NoteTool;
            this.#childFlavour_accessor_storage = __runInitializers(this, _childFlavour_initializers, 'affine:paragraph');
            this.#childType_accessor_storage = (__runInitializers(this, _childFlavour_extraInitializers), __runInitializers(this, _childType_initializers, 'text'));
            this.#tip_accessor_storage = (__runInitializers(this, _childType_extraInitializers), __runInitializers(this, _tip_initializers, 'Заметка'));
            __runInitializers(this, _tip_extraInitializers);
        }
    };
})();
export { EdgelessNoteSeniorButton };
//# sourceMappingURL=note-senior-button.js.map