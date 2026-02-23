import { ViewExtensionContext, ViewExtensionProvider } from '@blocksuite/affine-ext-loader';
import { effects } from './effects';
import { AiSeniorTool } from './src/toolbar/ai-senor-tool';

export class AiViewExtension extends ViewExtensionProvider {
  override name = 'affine-ai-view';

  override effect(): void {
    super.effect();
    effects();
  }

  override setup(context: ViewExtensionContext) {
    super.setup(context);

    if (this.isEdgeless(context.scope)) {
      context.register(AiSeniorTool);
    }
  }
}
