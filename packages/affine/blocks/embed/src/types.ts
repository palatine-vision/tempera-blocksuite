
import type { BlockComponent } from '@blocksuite/std';
export type ExternalEmbedBlockComponent = never;
export function isExternalEmbedBlockComponent(
  _block: BlockComponent
): _block is ExternalEmbedBlockComponent {
  return false;
}
