export interface MenuPopper<T extends HTMLElement> {
    element: T;
    dispose: () => void;
    cancel?: () => void;
}
export declare function createPopper<T extends keyof HTMLElementTagNameMap>(tagName: T, reference: HTMLElement, options?: {
    /** transition duration in ms */
    duration?: number;
    onDispose?: () => void;
    setProps?: (ele: HTMLElementTagNameMap[T]) => void;
    /** right offset percentage for positioning (default: 69%) */
    rightOffset?: string;
    leftOffsetAbsolute?: string;
}): MenuPopper<HTMLElementTagNameMap[T]>;
//# sourceMappingURL=create-popper.d.ts.map