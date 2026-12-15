import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = 'out/en';

if (existsSync(root)) {
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (p.endsWith('.html')) {
        const html = readFileSync(p, 'utf8');
        const next = html.replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">');
        if (next !== html) writeFileSync(p, next);
      }
    }
  };
  walk(root);
}
