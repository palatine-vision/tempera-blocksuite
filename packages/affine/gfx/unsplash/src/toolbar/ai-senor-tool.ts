import { html } from 'lit';
import { SeniorToolExtension } from '@blocksuite/affine-widget-edgeless-toolbar';

export const UnSplashSeniorTool = SeniorToolExtension('unsplash', ({ block }) => {
  return {
    name: 'Unsplash',
    content: html`
    <unsplash-tool-modal-lint .std=${block.std}></unsplash-tool-modal-lint>
    `,
    enable: true,
  };
});