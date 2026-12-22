import { cpSync, mkdirSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');

for (const file of ['index.html', 'explore.html', 'tuesday.html', 'styles.css', 'explore.css', 'tuesday.css']) {
  cpSync(file, `dist/${file}`);
}

cpSync('js', 'dist/js', { recursive: true });
cpSync('assets', 'dist/assets', { recursive: true });
