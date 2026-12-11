import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import llms from 'astro-llms-md';
import icon from 'astro-icon';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { SITE_DESCRIPTION, SITE_TITLE } from './src/consts';
import { contactSuccessPath } from './src/utils/contact';

// Lê o .env local, se existir. Variáveis do ambiente de build, como as da Cloudflare, têm prioridade.
if (existsSync('.env')) process.loadEnvFile();
const { SITE_URL } = process.env;
if (!SITE_URL) {
  throw new Error('Defina SITE_URL com a URL pública do site, no .env ou no ambiente de build.');
}

export default defineConfig({
  site: SITE_URL,
  adapter: cloudflare({ imageService: 'compile', prerenderEnvironment: 'node' }),
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Atkinson Hyperlegible Next',
      cssVariable: '--font-atkinson',
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      weights: [400, 700],
      styles: ['normal'],
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'monospace'],
    },
  ],
  integrations: [
    icon({ iconDir: './src/assets/icons' }),
    sitemap({
      // Exclui qualquer página marcada com noindex no HTML gerado.
      filter: (page) =>
        !/<meta[^>]+name="robots"[^>]+noindex/i.test(
          readFileSync(`dist/client${new URL(page).pathname}index.html`, 'utf8'),
        ),
    }),
    llms({
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      exclude: ['404', '404.html', '500', '500.html', 'admin', contactSuccessPath.replaceAll('/', '')],
    }),
    {
      name: 'llms-utf8',
      hooks: {
        'astro:build:done': ({ dir }) => {
          // Identifica o UTF-8 ao abrir os arquivos de texto no navegador.
          for (const name of ['llms.txt', 'llms-full.txt']) {
            const file = new URL(name, dir);
            writeFileSync(file, '\uFEFF' + readFileSync(file, 'utf8'));
          }
        },
      },
    },
  ],
  // Gera várias larguras e o srcset das imagens, inclusive as do corpo dos posts.
  // A capa e os cards mantêm as larguras definidas nos componentes.
  image: {
    layout: 'constrained',
    // Larguras das imagens do corpo: o texto tem no máximo 768 px (1536 px em telas 2x).
    breakpoints: [640, 1024, 1536],
  },
  output: "static",
  session: false,
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
