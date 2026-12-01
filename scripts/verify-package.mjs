#!/usr/bin/env node
/**
 * Valida o pacote publicável de ponta a ponta, como um projeto consumidor real:
 *  1. build + `pnpm pack` da biblioteca
 *  2. copia tests/consumer para um diretório temporário (fora do workspace)
 *  3. instala o tarball + peerDependencies com npm
 *  4. typecheck (moduleResolution bundler e nodenext, skipLibCheck: false)
 *  5. build de produção
 *  6. tree-shaking: o entry que importa só o GlassButton não pode conter
 *     switch, canvas, three.js nem o provider
 *  7. orçamento de tamanho: React + GlassButton abaixo de BUDGET_KB (gzip)
 */
import { execSync } from 'node:child_process';
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { gzipSync } from 'node:zlib';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
/** React 19 (~66 kB gzip) + GlassButton (~2 kB) + margem. */
const BUDGET_KB = 75;
const lib = join(root, 'packages/clexxus-ui');
const run = (cmd, cwd) => {
  console.log(`\n$ ${cmd}`);
  execSync(cmd, { cwd, stdio: 'inherit' });
};

const work = mkdtempSync(join(tmpdir(), 'clexxus-verify-'));
try {
  run('pnpm build', lib);
  run(`pnpm pack --pack-destination ${work}`, lib);
  const tarball = readdirSync(work).find((f) => f.endsWith('.tgz'));

  const app = join(work, 'consumer');
  cpSync(join(root, 'tests/consumer'), app, { recursive: true });

  const peers = [
    'react@~19.3.1',
    'react-dom@~19.3.1',
    'three@~0.187.0',
    '@react-three/fiber@~9.8.2',
    '@react-three/drei@~10.7.9',
    'gsap@^3.15',
  ];
  const dev = [
    'vite@^8.4',
    '@vitejs/plugin-react@^6.3',
    'typescript@~6.0.3',
    '@types/react@^19',
    '@types/react-dom@^19',
    '@types/three@~0.187.0',
    'tailwindcss@^4.3',
    '@tailwindcss/vite@^4.3',
  ];
  run(`npm install --no-audit --no-fund ../${tarball} ${peers.join(' ')}`, app);
  run(`npm install --no-audit --no-fund -D ${dev.join(' ')}`, app);
  run('npm run typecheck', app);
  run('npm run build', app);

  // Tree-shaking do entry "só botão"
  const html = readFileSync(join(app, 'dist/button.html'), 'utf8');
  const chunks = [...html.matchAll(/(?:src|href)="\/assets\/([^"]+\.js)"/g)].map((m) => m[1]);
  const code = chunks.map((c) => readFileSync(join(app, 'dist/assets', c), 'utf8')).join('\n');
  const mustNotContain = {
    'cx-switch': 'GlassSwitch',
    'cx-canvas': 'ClexxusCanvas',
    WebGLRenderer: 'three.js',
    ClexxusThemeProvider: 'provider',
  };
  const leaks = Object.entries(mustNotContain).filter(([needle]) => code.includes(needle));
  if (!code.includes('cx-button')) throw new Error('GlassButton ausente do entry "só botão"');
  if (leaks.length) {
    throw new Error(
      `Tree-shaking falhou — vazou: ${leaks.map(([n, d]) => `${d} (${n})`).join(', ')}`,
    );
  }
  const gzipKb = gzipSync(code, { level: 9 }).length / 1024;
  if (gzipKb > BUDGET_KB) {
    throw new Error(
      `Orçamento excedido: entry "só botão" com ${gzipKb.toFixed(1)} kB gzip (limite ${BUDGET_KB} kB)`,
    );
  }
  console.log(
    `\n✓ Entry "só botão": ${gzipKb.toFixed(1)} kB gzip (orçamento ${BUDGET_KB} kB, inclui React)`,
  );
  console.log('✓ Pacote verificado: tipos (bundler + nodenext), build, tree-shaking e tamanho OK');
} finally {
  rmSync(work, { recursive: true, force: true });
}
