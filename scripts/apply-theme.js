// Applies the "Forest" visual theme on top of the original design.
// Content/text is untouched – only colours, fonts and shapes change.
// Always starts from source/original-ui/ so it is safe to re-run.
// Usage: node scripts/apply-theme.js           (apply theme)
//        node scripts/apply-theme.js --original (restore the original UI)
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const orig = (f) => path.join(root, 'source', 'original-ui', f);
const targets = { 'portfolio-view.jsx': 'app', 'globals.css': 'app', 'Portfolio.jsx': 'app', 'layout.js': 'app' };

const HEX = {
  // blue/indigo family -> teal
  '#3451E6': '#0F766E', '#EEF1FF': '#E4F3F0', '#9AABFF': '#5EEAD4', '#C7D0FF': '#A7F3E4', '#1D2647': '#123530',
  '#B9C4FF': '#8FD9CC', '#AEBBFF': '#A9DDD3', '#DCE3FF': '#D3EEE9', '#F4F6FF': '#F1FAF8', '#4A5BB8': '#2E9C8E',
  '#3A4A80': '#2C6B60', '#2A3552': '#24453E', '#2E3A5C': '#2B4A43', '#1E2740': '#1C332E', '#3A4560': '#3A5A52',
  '#7C3AED': '#0284C7', '#C4B5FD': '#86EFAC', '#67E8F9': '#7DD3FC', '#22D3EE': '#38BDF8',
  // dark navy -> deep forest
  '#0A0E1A': '#0A1412', '#111729': '#0F1D19', '#1A2238': '#152621', '#1C2335': '#1A2B26', '#263049': '#243830',
  '#222B42': '#21332D', '#36405A': '#35504A',
  // greys on dark
  '#A9B2C7': '#AEBDB7', '#8C96AD': '#93A59E', '#6E7891': '#7B8E87', '#E6E9F2': '#E8F0EC', '#C9D0E0': '#CBD8D3', '#D7DCEA': '#D9E5E0',
  // warm light neutrals
  '#F6F7FB': '#F6F4EE', '#E3E7F0': '#E6E1D6', '#D5DBE7': '#D9D2C4', '#CBD3E6': '#CFC7B7', '#F1F4FA': '#F2EFE7',
  '#F8FAFC': '#FAF8F3', '#F1F5F9': '#F1EEE6',
  // text slates -> warm green-grey
  '#0F172A': '#14201C', '#334155': '#34423D', '#475569': '#46544F', '#64748B': '#5B6B65'
};
const RGB = { '52,81,230': '15,118,110', '154,171,255': '94,234,212', '120,140,255': '45,212,191', '124,58,237': '2,132,199', '10,14,26': '10,20,18', '15,23,42': '20,32,28' };

function theme(name, s) {
  s = s.replace(/#[0-9A-Fa-f]{6}\b/g, (m) => HEX[m.toUpperCase()] || m);
  s = s.replace(/rgba\((\d+),\s?(\d+),\s?(\d+)/g, (m, r, g, b) => (RGB[`${r},${g},${b}`] ? `rgba(${RGB[`${r},${g},${b}`]}` : m));
  s = s.replace(/'Space Grotesk'/g, "'Manrope'").replace(/Space\+Grotesk:wght@500;600;700/g, 'Manrope:wght@500;600;700;800');
  if (name === 'globals.css') {
    s += `
/* ---- Forest theme additions ---- */
.btn,.tab{border-radius:14px!important}
::selection{background:#0F766E;color:#fff}
:focus-visible{outline:3px solid #0F766E;outline-offset:3px;border-radius:6px}
html{-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
`;
  }
  return s;
}

const restore = process.argv.includes('--original');
for (const [f, dir] of Object.entries(targets)) {
  const src = fs.readFileSync(orig(f), 'utf8');
  fs.writeFileSync(path.join(root, dir, f), restore ? src : theme(f, src));
}
console.log(restore ? 'Original UI restored.' : 'Forest theme applied.');
