import { ColorScheme } from '@blocksuite/affine-model';
import { ThemeProvider } from '@blocksuite/affine-shared/services';
import { LifeCycleWatcher } from '@blocksuite/std';
import { signal } from '@preact/signals-core';
import { createHighlighterCore, createOnigurumaEngine, } from 'shiki';
import getWasm from 'shiki/wasm';
import { CodeBlockConfigExtension } from './code-block-config.js';
import { CODE_BLOCK_DEFAULT_DARK_THEME, CODE_BLOCK_DEFAULT_LIGHT_THEME, } from './highlight/const.js';
export class CodeBlockHighlighter extends LifeCycleWatcher {
    constructor() {
        super(...arguments);
        this.highlighter$ = signal(null);
        this._loadTheme = async (highlighter) => {
            const config = this.std.getOptional(CodeBlockConfigExtension.identifier);
            const darkTheme = config?.theme?.dark ?? CODE_BLOCK_DEFAULT_DARK_THEME;
            const lightTheme = config?.theme?.light ?? CODE_BLOCK_DEFAULT_LIGHT_THEME;
            this._darkThemeKey = (await normalizeGetter(darkTheme)).name;
            this._lightThemeKey = (await normalizeGetter(lightTheme)).name;
            await highlighter.loadTheme(darkTheme, lightTheme);
            this.highlighter$.value = highlighter;
        };
    }
    static { this.key = 'code-block-highlighter'; }
    get themeKey() {
        const theme = this.std.get(ThemeProvider).theme$.value;
        return theme === ColorScheme.Dark
            ? this._darkThemeKey
            : this._lightThemeKey;
    }
    mounted() {
        super.mounted();
        createHighlighterCore({
            engine: createOnigurumaEngine(() => getWasm),
        })
            .then(this._loadTheme)
            .catch(console.error);
    }
    unmounted() {
        this.highlighter$.value?.dispose();
    }
}
/**
 * https://github.com/shikijs/shiki/blob/933415cdc154fe74ccfb6bbb3eb6a7b7bf183e60/packages/core/src/internal.ts#L31
 */
export async function normalizeGetter(p) {
    return Promise.resolve(typeof p === 'function' ? p() : p).then(r => r.default || r);
}
//# sourceMappingURL=code-block-service.js.map