// @ts-check
import { defineConfig } from 'astro/config';

// No ar em https://sites.fitdash.com.br (o deploy passa SITE_URL e BASE_PATH=/).
// Sem variáveis, a build local usa o endereço antigo: idesantos.github.io/fitdash.
const site = process.env.SITE_URL ?? 'https://idesantos.github.io';
const base = (process.env.BASE_PATH ?? '/fitdash').replace(/\/$/, '');

export default defineConfig({
  site,
  base: base || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  vite: {
    build: {
      // O padrão do Vite 8 mira navegadores de 2023 para cá (iOS 16.4). Com ele, o CSS sai com
      // @media (width<=720px), que iPhone com iOS 15 ou anterior ignora: o celular recebe o layout de computador.
      target: ['safari14', 'ios14', 'chrome87', 'edge88', 'firefox78'],
      cssTarget: ['safari12', 'ios12', 'chrome70', 'edge79', 'firefox68'],
    },
  },
});
