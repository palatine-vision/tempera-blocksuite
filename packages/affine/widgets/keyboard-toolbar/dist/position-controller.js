import { DisposableGroup } from '@blocksuite/global/disposable';
import { effect } from '@preact/signals-core';
/**
 * This controller is used to control the keyboard toolbar position
 */
export class PositionController {
    constructor(host) {
        this._disposables = new DisposableGroup();
        (this.host = host).addController(this);
    }
    hostConnected() {
        const { keyboard } = this.host;
        this._disposables.add(effect(() => {
            if (keyboard.visible$.value) {
                this.host.panelHeight$.value = keyboard.height$.value;
            }
        }));
        this.host.style.bottom = '0px';
    }
    hostDisconnected() {
        this._disposables.dispose();
    }
}
//# sourceMappingURL=position-controller.js.map