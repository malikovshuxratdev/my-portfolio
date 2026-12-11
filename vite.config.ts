import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

/** Preloads the latin files of the display and body fonts, so the hero's headline and copy don't wait for the CSS to discover them. */
function preloadFonts(patterns: RegExp[]): Plugin {
    return {
        name: 'preload-fonts',
        apply: 'build',
        transformIndexHtml(_html, ctx) {
            const files = Object.keys(ctx.bundle ?? {}).filter((f) => patterns.some((p) => p.test(f)));
            return files.map((f) => ({
                tag: 'link',
                attrs: { rel: 'preload', href: `/${f}`, as: 'font', type: 'font/woff2', crossorigin: '' },
                injectTo: 'head',
            }));
        },
    };
}

export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        preloadFonts([/bricolage-grotesque-latin-opsz-normal.*\.woff2$/, /onest-latin-wght-normal.*\.woff2$/]),
    ],
    resolve: {
        alias: { '@': path.resolve(import.meta.dirname, './src') },
    },
    build: {
        target: 'es2022',
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (!id.includes('node_modules')) return;
                    if (id.includes('motion')) return 'motion';
                    if (id.includes('i18next')) return 'i18n';
                    if (id.includes('react')) return 'vendor';
                },
            },
        },
    },
});
