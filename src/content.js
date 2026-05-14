import intro from '../content/intro.js';
import set1 from '../content/set1.js';
import set2 from '../content/set2.js';
import ending from '../content/ending.js';
import judas from '../content/disciples/judas.js';
import peter from '../content/disciples/peter.js';
import thomas from '../content/disciples/thomas.js';
import matthew from '../content/disciples/matthew.js';
import john from '../content/disciples/john.js';
import philip from '../content/disciples/philip.js';

const disciples = { judas, peter, thomas, matthew, john, philip };

export const DISCIPLE_ORDER = ['judas', 'peter', 'thomas', 'matthew', 'john', 'philip'];

export function getDisciple(id) {
  return disciples[id];
}

export function getAllDisciples() {
  return DISCIPLE_ORDER.map(id => disciples[id]);
}

export function getIntro() {
  return intro;
}

export function getEnding() {
  return ending;
}

export function getScene(sceneId) {
  if (!sceneId) return null;
  if (sceneId === 'set1') return set1;
  if (sceneId === 'set2') return set2;
  if (sceneId.startsWith('room:')) {
    const discipleId = sceneId.split(':')[1];
    return disciples[discipleId]?.room || null;
  }
  return null;
}
