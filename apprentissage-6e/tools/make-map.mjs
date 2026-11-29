// Pour régénérer : npm install world-atlas@2.0.2 topojson-client@3.1.0 d3-geo@3.1.1 (dans un dossier de travail), puis node make-map.mjs
// Génère public/js/content/jeux/carte-data.js à partir de Natural Earth (domaine public, via world-atlas).
import fs from 'node:fs';
import { feature, merge } from 'topojson-client';
import { geoNaturalEarth1, geoPath, geoCentroid, geoConicConformal } from 'd3-geo';

const OUT = '/home/user/mecanique017/apprentissage-6e/public/js/content/jeux/carte-data.js';
const topo110 = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-110m.json', 'utf8'));
const topo50 = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json', 'utf8'));

// ---------- Monde ----------
const W = 960, H = 500;
const countries = feature(topo110, topo110.objects.countries).features;
const proj = geoNaturalEarth1().fitExtent([[8, 8], [W - 8, H - 8]], { type: 'Sphere' });
const path = geoPath(proj).digits(1);

function continentOf(f) {
  const [lon, lat] = geoCentroid(f);
  const name = f.properties.name;
  if (lat < -60) return 'Antarctique';
  if (['Turkey', 'Cyprus', 'N. Cyprus', 'Georgia', 'Armenia', 'Azerbaijan', 'Kazakhstan', 'Russia'].includes(name)) return name === 'Russia' ? 'Russie' : 'Asie';
  if (['Papua New Guinea', 'New Zealand', 'Fiji', 'Solomon Is.', 'Vanuatu', 'New Caledonia'].includes(name)) return 'Océanie';
  if (lon < -25) return 'Amérique';
  if (lat > 35 && lon < 45) return 'Europe';
  if (lat > 12 && lon > 33) return 'Asie';
  if (lat > -40 && lat < 38 && lon >= -25 && lon < 55) return 'Afrique';
  if (lon > 110 && lat < -10) return 'Océanie';
  return 'Asie';
}
const byCont = {};
const geoms = topo110.objects.countries.geometries;
countries.forEach((f, i) => { (byCont[continentOf(f)] ||= []).push(geoms[i]); });
const continents = {};
for (const [c, gs] of Object.entries(byCont)) continents[c] = path(merge(topo110, gs));

const WANTED = {
  France: 'France', Brazil: 'le Brésil', China: 'la Chine', Egypt: 'l’Égypte', Australia: 'l’Australie', Canada: 'le Canada',
  India: 'l’Inde', Japan: 'le Japon', 'United States of America': 'les États-Unis', Russia: 'la Russie', Mexico: 'le Mexique',
  Argentina: 'l’Argentine', 'South Africa': 'l’Afrique du Sud', Morocco: 'le Maroc', Senegal: 'le Sénégal', Italy: 'l’Italie',
  Spain: 'l’Espagne', Germany: 'l’Allemagne', 'United Kingdom': 'le Royaume-Uni', Greece: 'la Grèce',
};
const pays = {};
for (const f of countries) if (WANTED[f.properties.name]) pays[WANTED[f.properties.name]] = path(f);
const all = '';

const P = (lon, lat) => proj([lon, lat]).map((v) => Math.round(v));
const oceans = [
  { name: 'l’océan Pacifique', zones: [P(-140, 5), P(170, 15), P(-115, -30)], r: 55 },
  { name: 'l’océan Atlantique', zones: [P(-40, 30), P(-20, -15)], r: 45 },
  { name: 'l’océan Indien', zones: [P(78, -20)], r: 50 },
  { name: 'l’océan Arctique', zones: [P(0, 82), P(150, 80)], r: 30 },
  { name: 'l’océan Austral', zones: [P(-60, -60), P(60, -58), P(150, -62)], r: 28 },
];
const equator = [P(-180, 0), P(180, 0)];
const sphere = path({ type: 'Sphere' });

// ---------- France ----------
const FW = 520, FH = 520;
const fr50 = feature(topo50, topo50.objects.countries).features.find((f) => f.properties.name === 'France');
const metro = { ...fr50, geometry: { type: 'MultiPolygon', coordinates: fr50.geometry.coordinates.filter((poly) => {
  const [lon, lat] = poly[0][0];
  return lon > -6 && lon < 10 && lat > 41 && lat < 52;
}) } };
const neighbors = feature(topo110, topo110.objects.countries).features.filter((f) => ['Spain', 'Italy', 'Switzerland', 'Germany', 'Belgium', 'Luxembourg', 'United Kingdom', 'Andorra', 'Netherlands', 'Austria'].includes(f.properties.name));
const fproj = geoConicConformal().parallels([44, 49]).rotate([-3, 0]).fitExtent([[30, 30], [FW - 30, FH - 30]], metro);
const fpath = geoPath(fproj).digits(1);
const FP = (lon, lat) => fproj([lon, lat]).map((v) => Math.round(v * 10) / 10);
const line = (pts) => 'M' + pts.map(([lo, la]) => FP(lo, la).join(',')).join('L');
const rivers = {
  'la Loire': line([[4.22, 44.84], [3.88, 45.04], [4.07, 46.04], [3.16, 46.99], [2.4, 47.4], [1.9, 47.9], [0.69, 47.39], [-0.55, 47.47], [-1.55, 47.22], [-2.2, 47.27]]),
  'la Seine': line([[4.72, 47.48], [4.08, 48.3], [3.3, 48.4], [2.35, 48.86], [1.5, 49.1], [1.1, 49.44], [0.11, 49.49]]),
  'le Rhône': line([[6.15, 46.2], [5.8, 45.95], [4.84, 45.76], [4.89, 44.93], [4.81, 43.95], [4.63, 43.68], [4.83, 43.33]]),
  'la Garonne': line([[0.9, 42.8], [0.75, 43.1], [1.44, 43.6], [0.62, 44.2], [-0.58, 44.84], [-1.05, 45.6]]),
};
const villes = { Paris: FP(2.35, 48.86), Lyon: FP(4.84, 45.76), Marseille: FP(5.37, 43.3), Bordeaux: FP(-0.58, 44.84), Toulouse: FP(1.44, 43.6), Lille: FP(3.06, 50.63), Nantes: FP(-1.55, 47.22), Strasbourg: FP(7.75, 48.58) };
const montagnes = { 'les Alpes': FP(6.6, 45.4), 'les Pyrénées': FP(0.6, 42.75), 'le Massif central': FP(2.9, 45.3), 'le Jura': FP(5.9, 46.6), 'les Vosges': FP(7.0, 48.2) };
const mers = { 'la Manche': FP(-2.2, 49.9), 'l’océan Atlantique': FP(-4.6, 46.0), 'la mer Méditerranée': FP(5.2, 42.6), 'la mer du Nord': FP(2.6, 51.4) };

const data = {
  world: { w: W, h: H, sphere, continents, pays, oceans, equator },
  france: { w: FW, h: FH, outline: fpath(metro), neighbors: neighbors.map((f) => fpath(f)).join(''), rivers, villes, montagnes, mers },
};
const js = `// Données cartographiques générées depuis Natural Earth (domaine public) via world-atlas.
// Ne pas modifier à la main : voir tests/ (script de génération décrit dans le README).
export const CARTES = ${JSON.stringify(data)};
`;
fs.mkdirSync('/home/user/mecanique017/apprentissage-6e/public/js/content/jeux', { recursive: true });
fs.writeFileSync(OUT, js);
console.log('écrit', OUT, Math.round(js.length / 1024), 'Ko', Object.keys(continents), Object.keys(pays).length, 'pays');
