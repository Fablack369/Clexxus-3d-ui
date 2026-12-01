#!/usr/bin/env node
/**
 * Monta o site estático publicado no GitHub Pages em `_site/`:
 *   /            → playground (build de produção contra o pacote compilado)
 *   /storybook/  → Storybook
 * Caminhos relativos: funciona em qualquer subcaminho (ex.: /Clexxus-3d-ui/).
 */
import { execSync } from 'node:child_process';
import { cpSync, existsSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const site = join(root, '_site');
const run = (cmd, env = {}) => {
  console.log(`\n$ ${cmd}`);
  execSync(cmd, { cwd: root, stdio: 'inherit', env: { ...process.env, ...env } });
};

rmSync(site, { recursive: true, force: true });

run('pnpm --filter clexxus-3d-ui build');
run('pnpm --filter playground build:pages', { VITE_STORYBOOK_URL: './storybook/' });
run('pnpm --filter clexxus-3d-ui build-storybook --quiet');

cpSync(join(root, 'apps/playground/dist'), site, { recursive: true });
cpSync(join(root, 'packages/clexxus-ui/storybook-static'), join(site, 'storybook'), {
  recursive: true,
});
// Sem processamento Jekyll (arquivos que começam com "_" seriam ignorados).
writeFileSync(join(site, '.nojekyll'), '');

if (!existsSync(join(site, 'index.html')) || !existsSync(join(site, 'storybook/index.html'))) {
  throw new Error('Site incompleto: faltam index.html do playground ou do Storybook');
}
console.log(`\n✓ Site pronto em ${site}`);
