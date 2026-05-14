const STORAGE_KEY = 'last-supper-game-state';

const initialState = {
  phase: 'intro',
  currentScene: null,
  currentLineIndex: 0,
  pendingSuspect: null,
  pendingNote: '',
  log1: null,
  log2: null,
  roomsVisited: [],
  finalSuspect: null,
  finalNote: '',
  recordReturn: null
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    // Reject state from older versions (different shape)
    if (typeof parsed.phase !== 'string' || !('currentScene' in parsed)) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch (e) {
    return null;
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

let state = load() || structuredClone(initialState);
const listeners = [];

export function getState() {
  return state;
}

export function setState(patch) {
  state = { ...state, ...patch };
  persist();
  listeners.forEach(fn => fn(state));
}

export function subscribe(fn) {
  listeners.push(fn);
}

export function reset() {
  state = structuredClone(initialState);
  persist();
  listeners.forEach(fn => fn(state));
}
