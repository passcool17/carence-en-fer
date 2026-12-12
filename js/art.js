// Illustrations vectorielles maison (aucune image externe). Couleurs par classes CSS (.a-*) : le mode sombre suit.
const NS = 'http://www.w3.org/2000/svg';

const GLYPHS = {
  definition: '<circle cx="118" cy="92" r="34"/><path d="M104 92h28"/><circle cx="206" cy="92" r="34"/><path d="M192 82h28M192 100h28"/><path d="M156 92h14M164 86l6 6-6 6"/>',
  'fer-oxygene': '<ellipse cx="112" cy="92" rx="34" ry="26"/><ellipse cx="112" cy="92" rx="14" ry="9"/><path d="M152 92h28M172 84l8 8-8 8"/><circle cx="214" cy="80" r="12"/><circle cx="232" cy="104" r="12"/>',
  signes: '<path d="M100 92c18-26 58-26 76 0-18 26-58 26-76 0z"/><circle cx="138" cy="92" r="11"/><path d="M204 60v64M192 72h24M192 112h24"/><path d="M226 84c6 6 6 10 0 16"/>',
  causes: '<path d="M160 50c18 26 28 42 28 58a28 28 0 0 1-56 0c0-16 10-32 28-58z"/><path d="M150 112a12 12 0 0 0 12 10"/>',
  diagnostic: '<path d="M140 50v70a20 20 0 0 0 40 0V50"/><path d="M132 50h56M140 92h40"/><path d="M210 70h26M210 90h18M210 110h26"/>',
  alimentation: '<path d="M96 120c0-34 22-54 52-54s52 20 52 54z"/><path d="M90 120h116"/><path d="M220 64c10 6 14 20 6 32M232 58c-4 8-2 14 4 18"/>',
  menstruations: '<rect x="116" y="60" width="88" height="74" rx="10"/><path d="M116 84h88M140 52v16M180 52v16"/><path d="M160 96c8 10 12 15 12 21a12 12 0 0 1-24 0c0-6 4-11 12-21z"/>',
  'prise-en-charge': '<rect x="118" y="56" width="84" height="72" rx="12"/><path d="M160 72v40M140 92h40"/>',
  resume: '<rect x="112" y="52" width="96" height="84" rx="10"/><path d="M130 80l8 8 14-16M162 82h30M130 108l8 8 14-16M162 110h30"/>',
  lexique: '<path d="M96 134l30-76h8l30 76"/><path d="M110 108h40"/><path d="M196 62v72M196 62h28a16 16 0 0 1 0 34h-28"/>',
  quiz: '<circle cx="160" cy="90" r="40"/><path d="M146 80c0-18 28-18 28 0 0 12-14 12-14 26"/><path d="M160 124v.5"/>',
  sources: '<path d="M118 54h60l24 24v62h-84z"/><path d="M178 54v24h24"/><path d="M134 100h52M134 116h52"/>',
};

// Pictogrammes des 7 signes, d'après l'infographie du post (trait simple, cercle).
export const SIGN_ICONS = {
  fatigue: '<rect x="11" y="17" width="24" height="14" rx="3"/><path d="M35 21.5h2.5v5H35"/><rect x="14" y="20" width="5" height="8" rx="1" class="i-red"/><path d="M27 18l-3 6h4l-3 6" class="i-acc"/>',
  paupieres: '<path d="M8 24c7-9 25-9 32 0-7 9-25 9-32 0z"/><circle cx="24" cy="24" r="5.5"/><circle cx="24" cy="24" r="2" class="i-fill"/><path d="M12 31c6 4 18 4 24 0" class="i-acc"/>',
  cheveux: '<path d="M8 34h32"/><path d="M16 34c0-8 3-14 0-22M24 34c0-8-3-14 0-22M32 34c0-8 3-14 0-22"/><circle cx="16" cy="36.5" r="2" class="i-fill"/><circle cx="24" cy="36.5" r="2" class="i-fill"/><circle cx="32" cy="36.5" r="2" class="i-fill"/>',
  'ongles-cassants': '<path d="M16 40V16a8 8 0 0 1 16 0v24"/><path d="M19 22v-5a5 5 0 0 1 10 0v5l-2 2-2-2-2 2-2-2-2 2z" class="i-acc"/>',
  cuillere: '<path d="M8 32c6-2 12-2 18 0l14 0"/><path d="M10 30c4-8 12-10 20-8"/><path d="M12 27c5-4 11-4 16-2" class="i-acc"/><path d="M8 36h32"/>',
  levres: '<path d="M8 24c4-6 10-8 16-4 6-4 12-2 16 4-6 8-26 8-32 0z"/><path d="M8 24h32"/><path d="M40 24l3-2-2 4 3 1" class="i-red"/>',
  jambes: '<path d="M22 8v14l-2 14h8M28 8v14l2 6-4 8"/><path d="M10 16c-2 3 2 5 0 8s2 5 0 8M38 16c2 3-2 5 0 8s-2 5 0 8" class="i-acc"/>',
};

export function signIcon(id, size = 56) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 48 48'); svg.setAttribute('width', size); svg.setAttribute('height', size);
  svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false'); svg.setAttribute('class', 'sign-ico');
  svg.innerHTML = `<circle cx="24" cy="24" r="22.5" class="i-ring"/><g class="i-line">${SIGN_ICONS[id] || ''}</g>`;
  return svg;
}

// Schéma : réserves (ferritine) -> moelle -> globule rouge (hémoglobine) -> oxygène aux organes.
export function schema() {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 360 200'); svg.setAttribute('class', 'schema-svg'); svg.setAttribute('role', 'img');
  svg.setAttribute('aria-labelledby', 'schema-t');
  svg.innerHTML = `<title id="schema-t">Le trajet du fer : réserves (ferritine), transport (transferrine), globule rouge (hémoglobine), oxygène livré aux organes</title>
    <rect width="360" height="200" rx="14" class="a-bg"/>
    <g class="s-node"><rect x="14" y="34" width="72" height="58" rx="10"/><text x="50" y="58">Réserves</text><text x="50" y="76" class="s-sub">ferritine</text></g>
    <path d="M90 63h34" class="s-arrow"/><path d="M118 57l8 6-8 6" class="s-arrow"/>
    <text x="104" y="96" class="s-sub">transferrine</text>
    <g class="s-cell"><ellipse cx="176" cy="63" rx="44" ry="30"/><ellipse cx="176" cy="63" rx="18" ry="10" class="s-hole"/></g>
    <text x="176" y="112" class="s-lab">Globule rouge</text><text x="176" y="128" class="s-sub">hémoglobine (fer + hème)</text>
    <path d="M224 63h34" class="s-arrow"/><path d="M252 57l8 6-8 6" class="s-arrow"/>
    <g class="s-o2"><circle cx="292" cy="50" r="13"/><circle cx="314" cy="72" r="13"/><text x="292" y="55">O₂</text><text x="314" y="77">O₂</text></g>
    <text x="300" y="112" class="s-lab">Oxygène</text><text x="300" y="128" class="s-sub">aux organes</text>
    <g class="s-fe"><circle cx="176" cy="63" r="9"/><text x="176" y="67">Fe</text></g>
    <text x="180" y="160" class="s-foot">Moins de fer → moins d’hémoglobine</text><text x="180" y="180" class="s-foot">→ moins d’oxygène livré aux organes</text>`;
  return svg;
}

// Besoins quotidiens en fer (mg), repères du NIH ODS : barres horizontales.
export function besoins() {
  const rows = [['Homme adulte', 8], ['Femme de 51 ans et plus', 8], ['Femme de 19 à 50 ans', 18], ['Grossesse', 27]];
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 360 210'); svg.setAttribute('class', 'schema-svg'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-labelledby', 'besoins-t');
  const bars = rows.map(([l, v], i) => { const y = 44 + i * 40, w = v * 9.5; return `<text x="14" y="${y}" class="b-lab">${l}</text><rect x="14" y="${y + 6}" width="${w}" height="16" rx="4" class="${v > 8 ? 'b-hl' : 'b-bar'}"/><text x="${20 + w}" y="${y + 19}" class="b-val">${v} mg</text>`; }).join('');
  svg.innerHTML = `<title id="besoins-t">Apports journaliers recommandés en fer : homme adulte 8 mg, femme de 51 ans et plus 8 mg, femme de 19 à 50 ans 18 mg, grossesse 27 mg</title><rect width="360" height="210" rx="14" class="a-bg"/><text x="14" y="24" class="b-title">Fer recommandé par jour (NIH)</text>${bars}`;
  return svg;
}

export function art(id) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false'); svg.setAttribute('class', 'art-svg');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  if (id === 'hero') {
    svg.setAttribute('viewBox', '0 0 360 190');
    svg.innerHTML = `<rect width="360" height="190" class="a-bg"/>
      <g class="a-ring"><circle cx="250" cy="96" r="40"/><circle cx="250" cy="96" r="70"/><circle cx="250" cy="96" r="104"/></g>
      <g class="a-cell"><ellipse cx="250" cy="96" rx="58" ry="40"/></g><ellipse cx="250" cy="96" rx="24" ry="14" class="a-hole"/>
      <g class="a-cell a-cell2"><ellipse cx="128" cy="132" rx="34" ry="23"/></g><ellipse cx="128" cy="132" rx="14" ry="8" class="a-hole"/>
      <g class="a-cell a-cell2"><ellipse cx="96" cy="56" rx="26" ry="18"/></g><ellipse cx="96" cy="56" rx="10" ry="6" class="a-hole"/>
      <g class="a-fe"><circle cx="250" cy="96" r="17"/><text x="250" y="103">Fe</text></g>
      <g class="a-dots"><circle cx="40" cy="150" r="5"/><circle cx="330" cy="30" r="6"/><circle cx="196" cy="168" r="4"/><circle cx="176" cy="30" r="4"/></g>`;
  } else {
    svg.setAttribute('viewBox', '0 0 320 180');
    svg.innerHTML = `<rect width="320" height="180" class="a-bg"/><circle cx="52" cy="36" r="44" class="a-sun"/><circle cx="278" cy="152" r="62" class="a-ring-fill"/><g class="a-line">${GLYPHS[id] || GLYPHS.definition}</g>`;
  }
  return svg;
}
