import type { ReadonlySignal } from '@preact/signals-core';
export interface VirtualKeyboardProvider {
    readonly visible$: ReadonlySignal<boolean>;
    readonly height$: ReadonlySignal<number>;
}
export interface VirtualKeyboardProviderWithAction extends VirtualKeyboardProvider {
    show: () => void;
    hide: () => void;
}
export declare const VirtualKeyboardProvider: import("@blocksuite/global/di").ServiceIdentifier<VirtualKeyboardProvider | VirtualKeyboardProviderWithAction> & (<U extends VirtualKeyboardProvider | VirtualKeyboardProviderWithAction = VirtualKeyboardProvider | VirtualKeyboardProviderWithAction>(variant: import("@blocksuite/global/di").ServiceVariant) => import("@blocksuite/global/di").ServiceIdentifier<U>);
export declare function isVirtualKeyboardProviderWithAction(provider: VirtualKeyboardProvider): provider is VirtualKeyboardProviderWithAction;
//# sourceMappingURL=virtual-keyboard-service.d.ts.map