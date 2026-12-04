/* Ilustraciones, íconos y rutinas armadas */
(function (root) {
'use strict';
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* Mapa muscular: silueta de frente o de espalda con el músculo que trabaja en color (m1 principal, m2 secundario) */
const mir = (d, s) => s > 0 ? d : d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (_, x, y) => `${(64 - +x).toFixed(1)},${y}`);
const pair = d => `<path d="${d}"/><path d="${mir(d, -1)}"/>`;
const one = d => `<path d="${d}"/>`;
const PARTS = {
  head: '<ellipse cx="32" cy="6.8" rx="4.1" ry="4.7"/>',
  // ─ frente ─
  neckf: one('M29.4,10.6 L34.6,10.6 L35.2,13.4 L28.8,13.4 Z'),
  delts: pair('M26.2,13.6 C22.2,13.2 18.4,14.8 17.6,19.2 L17.4,22 C19.6,21.2 21.6,19.6 23.6,19.2 L24.6,15.6 Z'),
  chest: pair('M31.6,14 L26.6,14 C25.2,15.6 24.4,17.8 24,20.2 C24.6,22.6 27.4,23.4 31.6,22.8 Z'),
  abs: one('M27.4,24 L36.6,24 L36.2,34.6 C34.4,35.6 29.6,35.6 27.8,34.6 Z'),
  obl: pair('M26.2,23.8 L24,22.4 C23.4,26.6 23.6,31 24.6,35 L26.6,34.4 Z'),
  biceps: pair('M17.4,23 C16.4,25.6 15.8,28.4 15.6,31 L19.6,31.4 C20.2,28.6 21.6,24.6 22.6,20.6 C20.8,21 18.8,21.8 17.4,23 Z'),
  forearm: pair('M15.4,32.2 C14.4,35 13.6,38 13.4,41 L16.2,41.4 C17,38.6 18.4,35.4 19.4,32.6 Z'),
  hipf: one('M24.8,36 C28,37.2 36,37.2 39.2,36 L39.8,40.2 L32,42.6 L24.2,40.2 Z'),
  abductor: pair('M24,36.6 C23,39 22.8,42 23.2,45 L24.4,41 Z'),
  quads: pair('M24.4,41.4 L29.6,43 C29.4,46 29.8,48.8 30.8,51 C30.6,52.4 30.4,53.6 30.2,54.8 L25.8,54.8 C24.2,51 23.4,46.4 24.4,41.4 Z'),
  adductor: pair('M31.6,43.8 L31.4,50.6 C30.4,49 29.9,46.6 30,43.2 Z'),
  shin: pair('M25.8,56.2 L30.2,56.2 C30.6,58.8 30.2,61.2 29.6,63.4 L26.8,63.4 C25.8,61 25.4,58.6 25.8,56.2 Z'),
  // ─ espalda ─
  traps: one('M29.2,10.6 L34.8,10.6 C35.8,12.6 37.8,13.6 39.4,14.2 L35.4,19.6 L32,24.6 L28.6,19.6 L24.6,14.2 C26.2,13.6 28.2,12.6 29.2,10.6 Z'),
  rdelts: pair('M24,14.6 C21,14.6 18.4,16 17.6,19.2 L17.4,22 C19.6,21.2 21.6,19.6 23.6,19.2 L25.6,16.6 Z'),
  lats: pair('M27.8,20.8 L31.4,25.6 L31.4,31.4 C29.4,31.8 27,32.2 25.4,33 C24.4,29.6 23.8,25 24,20.8 L25.6,18.4 Z'),
  lowback: one('M25.6,33.4 C28,32.2 36,32.2 38.4,33.4 L38.8,35.6 C34.6,36.6 29.4,36.6 25.2,35.6 Z'),
  triceps: pair('M17.4,23 C16.4,25.6 15.8,28.4 15.6,31 L19.6,31.4 C20.2,28.6 21.6,24.6 22.6,20.6 C20.8,21 18.8,21.8 17.4,23 Z'),
  forearmb: pair('M15.4,32.2 C14.4,35 13.6,38 13.4,41 L16.2,41.4 C17,38.6 18.4,35.4 19.4,32.6 Z'),
  glutes: pair('M31.4,37 L31.4,44.8 C28.2,45.6 25.2,45 23.8,43.2 C23.2,40.6 23.8,38.4 25.2,36.8 C27.2,37.2 29.4,37.2 31.4,37 Z'),
  hams: pair('M24,44.6 C26.4,46.4 29.2,46.4 31.4,46 L31,50.4 C30.6,52.2 30.4,53.6 30.2,54.8 L25.8,54.8 C24.4,51.6 23.6,48 24,44.6 Z'),
  calves: pair('M25.8,56.2 L30.2,56.2 C31.2,58 31,60.4 29.8,63.4 L26.8,63.4 C25.2,61 24.8,58.4 25.8,56.2 Z'),
};
const FRONT = ['head', 'neckf', 'delts', 'chest', 'obl', 'abs', 'biceps', 'forearm', 'hipf', 'abductor', 'quads', 'adductor', 'shin'];
const BACK = ['head', 'traps', 'rdelts', 'lats', 'lowback', 'triceps', 'forearmb', 'glutes', 'hams', 'calves'];
const figure = (view, hi, lo) => (view === 'b' ? BACK : FRONT).map(k => `<g class="${hi.includes(k) ? 'm1' : lo.includes(k) ? 'm2' : k === 'head' ? 'hd' : 'm0'}">${PARTS[k]}</g>`).join('');
const MAP = {
  squat:['Sentadilla','f',['quads'],['adductor','abductor']], legpress:['Prensa','f',['quads'],['adductor']], legext:['Extensión','f',['quads'],[]],
  legcurl:['Curl femoral','b',['hams'],['calves']], calf:['Talones','b',['calves'],[]], abduction:['Abducción','b',['glutes'],[]],
  adduction:['Aductores','f',['adductor'],[]], glutekick:['Patada glúteo','b',['glutes'],['hams']],
  hipthrust:['Hip thrust','b',['glutes'],['hams']], rdl:['Peso muerto','b',['hams','glutes'],['lowback']], bulgarian:['Búlgara','f',['quads'],['adductor']],
  chestpress:['Press pecho','f',['chest'],['delts']], incline:['Press inclinado','f',['chest','delts'],[]], shoulder:['Press hombros','f',['delts'],['chest']],
  pulldown:['Jalón','b',['lats'],['rdelts','forearmb']], row:['Remo','b',['lats','traps'],['rdelts']], row2:['Remo apoyado','b',['traps','lats'],['rdelts']],
  reversefly:['Apert. inversas','b',['rdelts'],['traps']], lateral:['Laterales','f',['delts'],[]], curl:['Curl bíceps','f',['biceps'],['forearm']],
  triceps:['Tríceps polea','b',['triceps'],[]], overhead:['Tríceps arriba','b',['triceps'],[]], abs:['Abdominales','f',['abs'],['obl']],
  generic:['Genérico','f',[],[]],
};
const PICS = {}; for (const k in MAP) { const [n, v, h, l] = MAP[k]; PICS[k] = [n, figure(v, h, l)]; }


const ICONS = {
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/>',
  camera: '<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M9 6l1.5-2h3L15 6"/>',
  shapes: '<circle cx="8" cy="8" r="4"/><rect x="13" y="13" width="8" height="8" rx="2"/><path d="M15 3l4 7h-8z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.4 1.2-3.8 2.4-5 .3 1.6 1 2.6 2.1 3 0-3 .1-5.6.5-8z"/>',
  today: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="12" cy="15.5" r="1.6" fill="currentColor" stroke="none"/>',
  chart: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/>',
  zoom: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  upload: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H4.5a3 3 0 0 0 3.5 4M16 6h3.5a3 3 0 0 1-3.5 4M12 13v4M8.5 20h7M9.5 17h5"/>',
  share: '<path d="M12 15V3M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  dots: '<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>',
  paste: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
  pencil: '<path d="M4 20l1-4L16 5l3 3L8 19l-4 1z"/><path d="M14 7l3 3"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  file: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  bar: '<path d="M3 12h18" stroke-width="2.4"/><rect x="5" y="7" width="3" height="10" rx="1"/><rect x="16" y="7" width="3" height="10" rx="1"/>',
};

/* ——— Rutinas armadas ——— */
function e(name, sets, rmin, rmax, icon, note, o) {
  o = o || {};
  return { id: uid(), name, sets, rmin, rmax, unit: o.unit || 'reps', icon, note: note || '', rest: o.rest || '', uni: !!o.uni, photo: null };
}
const R = (title, sub, exercises, type) => ({ title, sub, type: type || 'train', exercises });
const REST = () => ({ title: 'Descanso', sub: '', type: 'rest', exercises: [] });
const B = '2–3 min', I = '60–90 s';

const TEMPLATES = [
  { id: 'fb3', name: 'Cuerpo completo', days: '3 días', desc: 'Ideal para empezar o con poco tiempo. Todo el cuerpo en cada sesión, con días de descanso en el medio.',
    plan: () => [
      R('Cuerpo completo A', 'Fuerza general', [e('Sentadilla', 3, 8, 10, 'squat', '', { rest: B }), e('Press de banca', 3, 8, 10, 'chestpress', '', { rest: B }), e('Jalón al pecho', 3, 10, 12, 'pulldown', '', { rest: I }), e('Peso muerto rumano', 3, 10, 12, 'rdl', '', { rest: B }), e('Elevaciones laterales', 3, 12, 15, 'lateral', '', { rest: I }), e('Plancha', 3, 30, 45, 'abs', '', { unit: 's', rest: I })]),
      REST(),
      R('Cuerpo completo B', 'Volumen', [e('Prensa de piernas', 3, 10, 12, 'legpress', '', { rest: B }), e('Press inclinado con mancuernas', 3, 8, 12, 'incline', '', { rest: B }), e('Remo sentado en polea', 3, 10, 12, 'row', '', { rest: I }), e('Curl femoral', 3, 10, 12, 'legcurl', '', { rest: I }), e('Curl de bíceps', 3, 10, 12, 'curl', '', { rest: I }), e('Tríceps en polea', 3, 10, 12, 'triceps', '', { rest: I })]),
      REST(),
      R('Cuerpo completo C', 'Glúteos y espalda', [e('Hip thrust', 3, 8, 12, 'hipthrust', '', { rest: B }), e('Press militar', 3, 8, 10, 'shoulder', '', { rest: B }), e('Remo con pecho apoyado', 3, 10, 12, 'row2', '', { rest: I }), e('Zancadas', 3, 10, 12, 'bulgarian', '', { rest: I, uni: true }), e('Aperturas inversas', 3, 12, 15, 'reversefly', '', { rest: I }), e('Abdominales en máquina', 3, 12, 15, 'abs', '', { rest: I })]),
      REST(), REST()] },
  { id: 'tl4', name: 'Torso / Pierna', days: '4 días', desc: 'Equilibrio entre fuerza e hipertrofia. Cada grupo muscular se entrena dos veces por semana.',
    plan: () => [
      R('Torso A', 'Fuerza', [e('Press de banca', 4, 6, 8, 'chestpress', '', { rest: B }), e('Remo con barra', 4, 6, 8, 'row', '', { rest: B }), e('Press militar', 3, 8, 10, 'shoulder', '', { rest: B }), e('Jalón al pecho', 3, 10, 12, 'pulldown', '', { rest: I }), e('Curl de bíceps', 3, 10, 12, 'curl', '', { rest: I }), e('Tríceps en polea', 3, 10, 12, 'triceps', '', { rest: I })]),
      R('Pierna A', 'Cuádriceps', [e('Sentadilla', 4, 6, 8, 'squat', '', { rest: B }), e('Prensa de piernas', 3, 10, 12, 'legpress', '', { rest: B }), e('Extensión de cuádriceps', 3, 12, 15, 'legext', '', { rest: I }), e('Curl femoral', 3, 10, 12, 'legcurl', '', { rest: I }), e('Elevación de talones', 4, 12, 15, 'calf', '', { rest: I })]),
      REST(),
      R('Torso B', 'Hipertrofia', [e('Press inclinado con mancuernas', 3, 8, 12, 'incline', '', { rest: B }), e('Jalón con agarre neutro', 3, 10, 12, 'pulldown', '', { rest: I }), e('Remo con pecho apoyado', 3, 10, 12, 'row2', '', { rest: I }), e('Elevaciones laterales', 4, 12, 20, 'lateral', '', { rest: I }), e('Aperturas inversas', 3, 12, 15, 'reversefly', '', { rest: I }), e('Extensión de tríceps sobre la cabeza', 3, 10, 12, 'overhead', '', { rest: I })]),
      R('Pierna B', 'Cadena posterior', [e('Peso muerto rumano', 4, 8, 10, 'rdl', '', { rest: B }), e('Hip thrust', 3, 8, 12, 'hipthrust', '', { rest: B }), e('Sentadilla búlgara', 3, 8, 10, 'bulgarian', '', { rest: B, uni: true }), e('Curl femoral sentado', 3, 10, 15, 'legcurl', '', { rest: I }), e('Abducción de cadera', 3, 12, 15, 'abduction', '', { rest: I }), e('Abdominales', 3, 12, 15, 'abs', '', { rest: I })]),
      REST(), REST()] },
  { id: 'ppl5', name: 'Empuje · Tirón · Piernas', days: '5 días', desc: 'Para quienes ya entrenan seguido. Más volumen, sesiones enfocadas por patrón de movimiento.',
    plan: () => [
      R('Empuje', 'Pecho, hombros y tríceps', [e('Press de banca', 4, 6, 10, 'chestpress', '', { rest: B }), e('Press inclinado con mancuernas', 3, 8, 12, 'incline', '', { rest: B }), e('Press militar', 3, 8, 10, 'shoulder', '', { rest: B }), e('Elevaciones laterales', 3, 12, 20, 'lateral', '', { rest: I }), e('Tríceps en polea', 3, 10, 12, 'triceps', '', { rest: I }), e('Extensión de tríceps sobre la cabeza', 3, 10, 12, 'overhead', '', { rest: I })]),
      R('Tirón', 'Espalda y bíceps', [e('Dominadas o jalón al pecho', 4, 6, 10, 'pulldown', '', { rest: B }), e('Remo con barra', 3, 8, 10, 'row', '', { rest: B }), e('Remo con pecho apoyado', 3, 10, 12, 'row2', '', { rest: I }), e('Face pull', 3, 12, 15, 'reversefly', '', { rest: I }), e('Curl de bíceps', 3, 10, 12, 'curl', '', { rest: I }), e('Curl martillo', 3, 10, 12, 'curl', '', { rest: I })]),
      R('Piernas', 'Cuádriceps e isquios', [e('Sentadilla', 4, 6, 10, 'squat', '', { rest: B }), e('Peso muerto rumano', 3, 8, 10, 'rdl', '', { rest: B }), e('Prensa de piernas', 3, 10, 12, 'legpress', '', { rest: B }), e('Curl femoral', 3, 10, 12, 'legcurl', '', { rest: I }), e('Elevación de talones', 4, 12, 15, 'calf', '', { rest: I })]),
      REST(),
      R('Torso', 'Volumen de pecho y espalda', [e('Press inclinado en máquina', 3, 8, 10, 'incline', '', { rest: B }), e('Jalón con agarre neutro', 3, 10, 12, 'pulldown', '', { rest: I }), e('Press de pecho en máquina', 3, 10, 12, 'chestpress', '', { rest: I }), e('Remo sentado en polea', 3, 10, 12, 'row', '', { rest: I }), e('Elevaciones laterales', 3, 15, 20, 'lateral', '', { rest: I }), e('Curl de bíceps en polea', 3, 12, 15, 'curl', '', { rest: I })]),
      R('Piernas B', 'Glúteos y unilateral', [e('Hip thrust', 4, 8, 12, 'hipthrust', '', { rest: B }), e('Sentadilla búlgara', 3, 8, 10, 'bulgarian', '', { rest: B, uni: true }), e('Extensión de cuádriceps', 3, 12, 15, 'legext', '', { rest: I }), e('Curl femoral sentado', 3, 10, 15, 'legcurl', '', { rest: I }), e('Abdominales en máquina', 3, 12, 15, 'abs', '', { rest: I })]),
      REST()] },
  { id: 'glu4', name: 'Glúteos y piernas', days: '4 días', desc: 'Foco en tren inferior y glúteos, con un día de tren superior para mantener el equilibrio.',
    plan: () => [
      R('Glúteos e isquios', 'Cadena posterior', [e('Hip thrust', 4, 8, 12, 'hipthrust', '', { rest: B }), e('Peso muerto rumano', 3, 10, 12, 'rdl', '', { rest: B }), e('Patada de glúteo en polea', 3, 12, 15, 'abduction', '', { rest: I, uni: true }), e('Abducción en máquina', 3, 15, 20, 'abduction', '', { rest: I }), e('Curl femoral', 3, 10, 15, 'legcurl', '', { rest: I })]),
      R('Tren superior', 'Espalda, hombros y brazos', [e('Jalón al pecho', 3, 10, 12, 'pulldown', '', { rest: I }), e('Remo sentado en polea', 3, 10, 12, 'row', '', { rest: I }), e('Press de hombros con mancuernas', 3, 10, 12, 'shoulder', '', { rest: I }), e('Elevaciones laterales', 3, 12, 15, 'lateral', '', { rest: I }), e('Press de pecho en máquina', 3, 10, 12, 'chestpress', '', { rest: I }), e('Tríceps en polea', 3, 12, 15, 'triceps', '', { rest: I })]),
      REST(),
      R('Cuádriceps y glúteos', 'Fuerza de piernas', [e('Sentadilla', 4, 8, 10, 'squat', '', { rest: B }), e('Sentadilla búlgara', 3, 10, 10, 'bulgarian', '', { rest: B, uni: true }), e('Prensa de piernas', 3, 12, 15, 'legpress', '', { rest: B }), e('Extensión de cuádriceps', 3, 12, 15, 'legext', '', { rest: I }), e('Elevación de talones', 3, 15, 20, 'calf', '', { rest: I })]),
      R('Glúteos y core', 'Bombeo y estabilidad', [e('Puente de glúteos', 3, 12, 15, 'hipthrust', '', { rest: I }), e('Estocadas caminando', 3, 12, 12, 'bulgarian', '', { rest: I, uni: true }), e('Abducción en máquina', 3, 20, 20, 'abduction', '', { rest: I }), e('Plancha', 3, 30, 45, 'abs', '', { unit: 's', rest: I }), e('Crunch en máquina', 3, 15, 15, 'abs', '', { rest: I })]),
      REST(), REST()] },
  { id: 'knee5', name: 'Fuerza con rodilla operada', days: '5 días', desc: 'Prioriza recuperar la pierna operada con trabajo unilateral. Las cargas siempre según tu kinesiólogo.',
    plan: () => kneePlan() },
];

function kneePlan() {
  const BIG = '2–3 min', ISO = '60–120 s';
  return [
    R('Piernas A', 'Cuádriceps y fuerza general', [
      e('Sentadilla con barra o multipower', 3, 6, 10, 'squat', 'Ejercicio principal de fuerza. Usá solo el rango y la variante aprobados para tu rodilla.', { rest: BIG }),
      e('Prensa de piernas', 3, 8, 12, 'legpress', 'Volumen adicional para cuádriceps y glúteos.', { rest: BIG }),
      e('Extensión de cuádriceps', 3, 10, 15, 'legext', 'Trabajo directo del cuádriceps, clave para recuperar la fuerza de la rodilla. Rango y carga según rehabilitación.', { rest: ISO }),
      e('Elevación de talones', 3, 10, 15, 'calf', 'Gemelos y capacidad de empuje del tobillo.', { rest: ISO }),
      e('Abducción de cadera en polea o máquina', 2, 12, 15, 'abduction', 'Glúteo medio y control de la pelvis. Las reps son por lado.', { rest: ISO })]),
    R('Tren superior A', 'Pecho, espalda, hombros y brazos', [
      e('Press de pecho en máquina o banca', 3, 6, 10, 'chestpress', '', { rest: BIG }), e('Jalón al pecho', 3, 8, 12, 'pulldown', '', { rest: BIG }),
      e('Remo sentado en polea', 3, 8, 12, 'row', '', { rest: BIG }), e('Press de hombros sentado', 3, 8, 12, 'shoulder', '2 o 3 series según cómo llegues.', { rest: BIG }),
      e('Elevaciones laterales', 3, 12, 20, 'lateral', '', { rest: ISO }), e('Curl de bíceps', 3, 10, 15, 'curl', '', { rest: ISO }), e('Tríceps en polea con cuerda', 3, 10, 15, 'triceps', '', { rest: ISO })]),
    R('Piernas B', 'Isquiotibiales, glúteos y trabajo unilateral', [
      e('Peso muerto rumano con mancuernas', 3, 8, 12, 'rdl', 'Cadena posterior: glúteos e isquiotibiales. Confirmá la carga con tu kinesiólogo.', { rest: BIG }),
      e('Curl femoral sentado', 3, 10, 15, 'legcurl', 'Fortalece directamente los isquiotibiales. Especialmente relevante tras un injerto de este grupo muscular.', { rest: ISO }),
      e('Hip thrust', 3, 8, 12, 'hipthrust', 'Trabajo directo de glúteos, con poca carga sobre la espalda.', { rest: BIG }),
      e('Prensa unilateral', 3, 8, 12, 'legpress', 'Permite comparar y trabajar cada lado por separado. Solo si tu kinesiólogo autorizó la carga unilateral.', { rest: BIG, uni: true })]),
    R('Tren superior B', 'Espalda, pecho, hombros y brazos', [
      e('Press inclinado con mancuernas', 3, 8, 12, 'incline', '', { rest: BIG }), e('Remo con pecho apoyado', 3, 8, 12, 'row2', '', { rest: BIG }),
      e('Jalón al pecho con agarre neutro', 3, 8, 12, 'pulldown', '', { rest: BIG }), e('Aperturas inversas en máquina', 3, 12, 15, 'reversefly', 'Deltoides posteriores y parte alta de la espalda.', { rest: ISO }),
      e('Curl de bíceps inclinado', 3, 10, 15, 'curl', '', { rest: ISO }), e('Extensión de tríceps por encima de la cabeza', 3, 10, 15, 'overhead', '', { rest: ISO })]),
    R('Piernas C', 'Fuerza unilateral y complemento', [
      e('Sentadilla búlgara', 3, 8, 10, 'bulgarian', 'Fuerza unilateral de cuádriceps y glúteos. Requiere autorización para este nivel de carga y control.', { rest: BIG, uni: true }),
      e('Sentadilla con carga moderada', 3, 8, 10, 'squat', 'Variante aprobada. Si el lunes hiciste sentadilla pesada, usá una más liviana.', { rest: BIG }),
      e('Extensión de cuádriceps unilateral', 3, 10, 15, 'legext', 'Sirve para detectar y reducir diferencias de fuerza entre lados.', { rest: ISO, uni: true }),
      e('Elevación de talones', 3, 12, 15, 'calf', 'Si llegás muy fatigado, alternalo con el lunes.', { rest: ISO })]),
    R('Opcional', 'Brazos, hombros y abdominales', [
      e('Elevaciones laterales', 3, 15, 20, 'lateral', '', { rest: ISO }), e('Curl de bíceps en polea', 3, 10, 15, 'curl', '', { rest: ISO }),
      e('Tríceps con cuerda', 3, 10, 15, 'triceps', '', { rest: ISO }), e('Abdominales en máquina', 3, 10, 15, 'abs', '', { rest: ISO })], 'optional'),
    REST()];
}

const THEMES = [
  { id: 'brasa', name: 'Brasa', a: '#FF5A1F', l: '#F2F2EF', d: '#0C0C0B' },
  { id: 'lima', name: 'Lima', a: '#C8F031', l: '#EEF0EC', d: '#0A0B09' },
  { id: 'oceano', name: 'Océano', a: '#2E6BFF', l: '#EDF0F5', d: '#090B10' },
  { id: 'flamenco', name: 'Flamenco', a: '#FF4D8D', l: '#F5F0F1', d: '#0E0B0C' },
  { id: 'bosque', name: 'Bosque', a: '#1F7A57', ad: '#3DBB86', l: '#EFF1EC', d: '#0A0C0A' },
  { id: 'violeta', name: 'Violeta', a: '#6C4DFF', ad: '#8C75FF', l: '#F0EFF5', d: '#0B0A10' },
  { id: 'grafito', name: 'Grafito', a: '#1C1C1C', ad: '#ECECE8', l: '#F2F2EF', d: '#0C0C0B' },
];


/* Estilos: el aspecto general de la app (independiente del color). pv = vista previa en Ajustes */
const SKINS = [
  { id: 'nitido', name: 'Nítido', d: 'Limpio, con color', pv: { bg: 'bg', card: 'card', hero: 'accent', r: 6, ring: '' } },
  { id: 'perla', name: 'Perla', d: 'Suave, tarjetas que flotan', pv: { bg: '#E8EBF0', bgd: '#0E1117', card: '#F8F9FB', cardd: '#171B23', hero: '#1E2433', herod: '#2B3345', r: 8, ring: '0 4px 10px rgba(26,32,48,.12)' } },
  { id: 'clasico', name: 'Clásico', d: 'Como las apps del iPhone', pv: { bg: '#F2F2F7', bgd: '#000000', card: '#FFFFFF', cardd: '#1C1C1E', hero: 'card', r: 4, ring: '' } },
  { id: 'degrade', name: 'Degradé', d: 'Vivo, efecto vidrio', pv: { bg: 'grad', card: 'rgba(255,255,255,.65)', cardd: 'rgba(255,255,255,.08)', hero: 'grad', r: 8, ring: '' } },
  { id: 'contraste', name: 'Contraste', d: 'Bordes gruesos, títulos fuertes', pv: { bg: 'bg', card: 'card', hero: 'accent', r: 2, ring: 'hard' } },
  { id: 'mono', name: 'Mono', d: 'Letra de máquina, minimal', pv: { bg: 'bg', card: 'card', hero: 'ink', r: 1, ring: 'line' } },
];

const AI_PROMPT = `Convertí la rutina de gimnasio que te paso al final al formato exacto de abajo. Respondé SOLO con la rutina dentro de un bloque de código (\`\`\`), sin explicaciones ni texto extra.

FORMATO:
## Día de la semana | Nombre del día | Descripción corta
- Ejercicio | series x repeticiones | detalles opcionales

REGLAS:
- Usá los días Lunes a Domingo. Si la rutina no dice días, repartilos (ej.: 3 días → Lunes, Miércoles y Viernes).
- Repeticiones como "3x10" o con rango "4x8-12". Por tiempo: "3x30 seg". Al fallo: "3x fallo".
- Si un ejercicio es por pierna o por lado, agregá "| por pierna".
- Si hay descanso entre series, agregá "| desc 90 s".
- Aclaraciones o técnica: "| nota: texto" (siempre al final).
- Un ejercicio por línea. Días de descanso: solo "## Domingo | Descanso", sin ejercicios debajo.
- Si un día es opcional, agregá "| opcional" en el encabezado.

EJEMPLO:
## Lunes | Piernas | Cuádriceps y glúteos
- Sentadilla | 4x8-10 | desc 2 min
- Estocadas | 3x12 | por pierna
- Plancha | 3x30 seg

MI RUTINA:
`;

root.RA = { uid, PICS, ICONS, TEMPLATES, THEMES, SKINS, AI_PROMPT, kneePlan };
})(window);
