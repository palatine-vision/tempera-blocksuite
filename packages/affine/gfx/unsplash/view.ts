  import { ViewExtensionContext, ViewExtensionProvider } from '@blocksuite/affine-ext-loader';
  import { effects } from './effects';
  import { UnSplashSeniorTool } from './src/toolbar/ai-senor-tool';

  export class UnSplashViewExtension extends ViewExtensionProvider {
    override name = 'affine-unsplash-view';

    override effect(): void {
      super.effect();
      effects();
    }

    override setup(context: ViewExtensionContext) {
      super.setup(context);

      if (this.isEdgeless(context.scope)) {
        context.register(UnSplashSeniorTool);
      }
    }
  }