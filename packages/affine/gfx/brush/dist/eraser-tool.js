import { EdgelessCRUDIdentifier, Overlay, } from '@blocksuite/affine-block-surface';
import { isTopLevelBlock } from '@blocksuite/affine-shared/utils';
import { Bound, linePolygonIntersects, } from '@blocksuite/global/gfx';
import { BaseTool } from '@blocksuite/std/gfx';
class EraserOverlay extends Overlay {
    constructor() {
        super(...arguments);
        this.currentPoint = null;
        this.size = 16;
    }
    render(ctx) {
        if (!this.currentPoint)
            return;
        ctx.globalAlpha = 0.33;
        ctx.fillStyle = '#aaa';
        ctx.beginPath();
        ctx.arc(this.currentPoint[0], this.currentPoint[1], this.size / 2, 0, Math.PI * 2);
        ctx.fill();
    }
}
export class EraserTool extends BaseTool {
    constructor() {
        super(...arguments);
        this._erasable = new Set();
        this._eraseTargets = new Set();
        this._updateOverlay = () => {
            const zoom = this.gfx.viewport.zoom;
            this._overlay.size = 16 / zoom;
            this._overlay.currentPoint = this._prevPoint;
            this._surfaceComponent?.refresh();
        };
        this._overlay = new EraserOverlay(this.gfx);
        this._prevPoint = [0, 0];
    }
    static { this.toolName = 'eraser'; }
    get _surfaceComponent() {
        return this.gfx.surfaceComponent;
    }
    _reset() {
        if (!this.gfx.surface) {
            return;
        }
        this._surfaceComponent?.renderer.removeOverlay(this._overlay);
        this._overlay.currentPoint = null;
        this._erasable.clear();
        this._eraseTargets.clear();
    }
    activate() {
        this._eraseTargets.forEach(erasable => {
            if (isTopLevelBlock(erasable)) {
                const ele = this.std.view.getBlock(erasable.id);
                ele && (ele.style.opacity = '1');
            }
            else {
                erasable.opacity = 1;
            }
        });
        this._reset();
    }
    dragEnd(_) {
        this.gfx.std
            .get(EdgelessCRUDIdentifier)
            .deleteElements(Array.from(this._eraseTargets));
        this._reset();
        this.doc.captureSync();
    }
    dragMove(e) {
        const currentPoint = this.gfx.viewport.toModelCoord(e.point.x, e.point.y);
        this._erasable.forEach(erasable => {
            if (erasable.isLocked())
                return;
            if (this._eraseTargets.has(erasable))
                return;
            if (isTopLevelBlock(erasable)) {
                const bound = Bound.deserialize(erasable.xywh);
                if (linePolygonIntersects(this._prevPoint, currentPoint, bound.points)) {
                    this._eraseTargets.add(erasable);
                    const ele = this.std.view.getBlock(erasable.id);
                    ele && (ele.style.opacity = '0.3');
                }
            }
            else {
                if (erasable.getLineIntersections(this._prevPoint, currentPoint)) {
                    this._eraseTargets.add(erasable);
                    erasable.opacity = 0.3;
                }
            }
        });
        this._prevPoint = currentPoint;
        this._updateOverlay();
    }
    dragStart(e) {
        this.doc.captureSync();
        const { point } = e;
        const [x, y] = this.gfx.viewport.toModelCoord(point.x, point.y);
        this._prevPoint = [x, y];
        this._erasable = new Set([
            ...this.gfx.layer.canvasElements,
            ...this.gfx.layer.blocks,
        ]);
        this._updateOverlay();
        this._surfaceComponent?.renderer.addOverlay(this._overlay);
    }
}
//# sourceMappingURL=eraser-tool.js.map