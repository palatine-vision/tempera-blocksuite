import { type VirtualKeyboardProvider } from '@blocksuite/affine-shared/services';
import type { BlockStdScope, ShadowlessElement } from '@blocksuite/std';
import { type Signal } from '@preact/signals-core';
import type { ReactiveController, ReactiveControllerHost } from 'lit';
/**
 * This controller is used to control the keyboard toolbar position
 */
export declare class PositionController implements ReactiveController {
    private readonly _disposables;
    host: ReactiveControllerHost & ShadowlessElement & {
        std: BlockStdScope;
        panelHeight$: Signal<number>;
        keyboard: VirtualKeyboardProvider;
        panelOpened: boolean;
    };
    constructor(host: PositionController['host']);
    hostConnected(): void;
    hostDisconnected(): void;
}
//# sourceMappingURL=position-controller.d.ts.map