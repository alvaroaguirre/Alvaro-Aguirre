// Astro integration: small fixes applied to legacy files after the build.
//
// public/coffeemap.html is kept byte-for-byte as it was in 2020 (it contains a public
// Mapbox browser token, and changing the file makes GitHub push protection flag it).
// Instead, the fixes are applied to the built copy in dist/:
//   - drop the old Google Analytics (UA) tag, which stopped working in 2023
//   - load csv2geojson and turf from unpkg with pinned versions (npmcdn.com is gone)
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export default function patchLegacy() {
  return {
    name: 'patch-legacy',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const file = fileURLToPath(new URL('coffeemap.html', dir));
        let html = await readFile(file, 'utf8');
        html = html
          .replace(/\s*<!-- Global site tag \(gtag\.js\)[\s\S]*?gtag\('config'[^<]*<\/script>/, '')
          .replace('https://npmcdn.com/csv2geojson@latest/csv2geojson.js', 'https://unpkg.com/csv2geojson@5.1.2/csv2geojson.js')
          .replace('https://npmcdn.com/@turf/turf/turf.min.js', 'https://unpkg.com/@turf/turf@7.2.0/turf.min.js');
        await writeFile(file, html);
      },
    },
  };
}
