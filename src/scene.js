import * as State from './state.js';
import { getScene } from './content.js';

export function startScene(sceneId) {
  State.setState({
    currentScene: sceneId,
    currentLineIndex: 0,
    phase: phaseForScene(sceneId)
  });
}

export function advance() {
  const s = State.getState();
  const scene = getScene(s.currentScene);
  if (!scene) return;
  const nextIndex = s.currentLineIndex + 1;
  if (nextIndex >= scene.lines.length) {
    transitionAfterScene(s.currentScene);
  } else {
    State.setState({ currentLineIndex: nextIndex });
  }
}

export function exitEarly() {
  const s = State.getState();
  if (s.phase === 'room_convo') {
    finishRoomVisit(s.currentScene);
  }
}

function phaseForScene(sceneId) {
  if (sceneId === 'set1') return 'set1';
  if (sceneId === 'set2') return 'set2';
  if (sceneId.startsWith('room:')) return 'room_convo';
  return 'intro';
}

function transitionAfterScene(sceneId) {
  if (sceneId === 'set1') {
    State.setState({
      phase: 'log1',
      currentScene: null,
      currentLineIndex: 0,
      pendingSuspect: null,
      pendingNote: ''
    });
  } else if (sceneId === 'set2') {
    State.setState({
      phase: 'log2',
      currentScene: null,
      currentLineIndex: 0,
      pendingSuspect: null,
      pendingNote: ''
    });
  } else if (sceneId.startsWith('room:')) {
    finishRoomVisit(sceneId);
  }
}

function finishRoomVisit(sceneId) {
  const discipleId = sceneId.split(':')[1];
  const visited = State.getState().roomsVisited;
  const next = visited.includes(discipleId) ? visited : [...visited, discipleId];
  State.setState({
    roomsVisited: next,
    phase: 'rooms',
    currentScene: null,
    currentLineIndex: 0
  });
}
