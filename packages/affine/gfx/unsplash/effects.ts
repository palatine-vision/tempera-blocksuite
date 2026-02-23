import { UnsplashToolModal } from "./src/toolbar/components/unsplash-tool-modal";

export function effects() {
  customElements.define('unsplash-tool-modal-lint', UnsplashToolModal);
}

declare global {
  interface HTMLElementTagNameMap {
    'unsplash-tool-modal-lint': UnsplashToolModal;
  }
}