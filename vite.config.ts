import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds, and removes unused chat screenshot PNGs from dist/.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }

          const aistudioAssets = path.resolve(distDir, 'assets/aistudio');
          if (fs.existsSync(aistudioAssets)) {
            for (const entry of fs.readdirSync(aistudioAssets)) {
              if (/^image_.*\.png$/i.test(entry)) {
                fs.rmSync(path.join(aistudioAssets, entry), { force: true });
              }
            }
          }
        },
      },
    ],
    build: {
      chunkSizeWarningLimit: 3500,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'data-q-idariyapi-a',
                test: /src[\\/]data[\\/]questions[\\/]idariyapi[\\/]cbk(1|10|11|12|13|14|2|3|4|5|6|7|8|9)\./,
                priority: 40,
              },
              {
                name: 'data-q-idariyapi-b',
                test: /src[\\/]data[\\/]questions[\\/]idariyapi[\\/]/,
                priority: 30,
              },
              {
                name: 'data-q-idare-a',
                test: /src[\\/]data[\\/]questions[\\/]idare13[\\/]law(1774|2860|2886|2942|3628)/,
                priority: 40,
              },
              {
                name: 'data-q-idare-b',
                test: /src[\\/]data[\\/]questions[\\/]idare13[\\/]law(4483|4688|4734|4735)/,
                priority: 40,
              },
              {
                name: 'data-q-idare-c',
                test: /src[\\/]data[\\/]questions[\\/]idare13[\\/]/,
                priority: 30,
              },
              {
                name: 'data-q-mahalli-a',
                test: /src[\\/]data[\\/]questions[\\/]mahalli7[\\/]law(2972|442|5216)/,
                priority: 40,
              },
              {
                name: 'data-q-mahalli-b',
                test: /src[\\/]data[\\/]questions[\\/]mahalli7[\\/]/,
                priority: 30,
              },
              {
                name: 'data-q-deneme-1',
                test: /src[\\/]data[\\/]questions[\\/]genelDenemeler[\\/]deneme(0[1-9]|10)_/,
                priority: 40,
              },
              {
                name: 'data-q-deneme-2',
                test: /src[\\/]data[\\/]questions[\\/]genelDenemeler[\\/]/,
                priority: 30,
              },
              {
                name: 'data-q-anayasa10',
                test: /src[\\/]data[\\/]questions[\\/]anayasa10[\\/]/,
                priority: 30,
              },
              {
                name: 'data-q-anayasa2709',
                test: /src[\\/]data[\\/]questions[\\/]anayasa2709[\\/]/,
                priority: 30,
              },
              {
                name: 'data-q-anayasaKarma',
                test: /src[\\/]data[\\/]questions[\\/]anayasaKarma[\\/]/,
                priority: 30,
              },
              {
                name: 'data-q-demokratiklesme',
                test: /src[\\/]data[\\/]questions[\\/]demokratiklesme[\\/]/,
                priority: 30,
              },
              {
                name: 'data-q-ekonomi',
                test: /src[\\/]data[\\/]questions[\\/]ekonomi[\\/]/,
                priority: 30,
              },
              {
                name: 'data-q-gygk',
                test: /src[\\/]data[\\/]questions[\\/](sosyoEkonomik|turkce|inkilap|ilidaresi5442)[\\/]/,
                priority: 30,
              },
              {
                name: 'data-flashcards',
                test: /src[\\/]data[\\/]flashcards[\\/]/,
                priority: 30,
              },
              {
                name: 'vendor-pdfjs',
                test: /node_modules[\\/]pdfjs-dist[\\/]/,
                priority: 50,
              },
              {
                name: 'vendor-react',
                test: /node_modules[\\/](react|react-dom)[\\/]/,
                priority: 50,
              },
            ],
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
