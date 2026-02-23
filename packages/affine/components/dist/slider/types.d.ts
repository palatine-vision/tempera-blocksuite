export type SliderRange = {
    /**
     * a series of points in slider
     */
    points: number[];
    /**
     * whether the points are uniformly distributed
     * @default true
     */
    uniform?: boolean;
};
export type SliderStyle = {
    width: string;
    height?: string;
    itemSize: number;
    itemIconSize: number;
    dragHandleSize: number;
    vertical?: boolean;
};
export type SliderSelectEvent = CustomEvent<{
    value: number;
}>;
//# sourceMappingURL=types.d.ts.map