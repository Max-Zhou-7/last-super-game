import * as State from './state.js';
import * as intro from './screens/intro.js';
import * as cinematic from './screens/cinematic.js';
import * as log from './screens/log.js';
import * as rooms from './screens/rooms.js';
import * as record from './screens/record.js';
import * as verdict from './screens/verdict.js';
import * as reveal from './screens/reveal.js';
import { startScene, advance, exitEarly } from './scene.js';

const app = document.getElementById('app');

const screens = {
  intro,
  set1: cinematic,
  set2: cinematic,
  log1: log,
  log2: log,
  rooms,
  room_convo: cinematic,
  record,
  verdict,
  reveal
};

function render() {
  const s = State.getState();
  const screen = screens[s.phase];
  if (!screen) {
    app.innerHTML = `
      <div class="screen">
        <h2>状态异常</h2>
        <p>当前阶段 "<code>${s.phase}</code>" 无法识别（可能是旧版本残留的存档）。</p>
        <button class="primary" data-action="reset">重置并重新开始</button>
      </div>
    `;
    return;
  }
  try {
    app.innerHTML = screen.render(s);
  } catch (err) {
    app.innerHTML = `
      <div class="screen">
        <h2>渲染出错</h2>
        <pre style="background:#fff;padding:12px;border-radius:4px;overflow:auto">${err.message}</pre>
        <button class="primary" data-action="reset">重置并重新开始</button>
      </div>
    `;
    console.error(err);
  }
}

function submitLog(s) {
  const noteEl = document.querySelector('[data-field="log-note"]');
  const note = noteEl ? noteEl.value : (s.pendingNote || '');
  const entry = { suspectId: s.pendingSuspect, note };
  if (s.phase === 'log1') {
    State.setState({ log1: entry, pendingSuspect: null, pendingNote: '' });
    startScene('set2');
  } else if (s.phase === 'log2') {
    State.setState({
      log2: entry,
      pendingSuspect: null,
      pendingNote: '',
      phase: 'rooms'
    });
  }
}

function submitVerdict(s) {
  const noteEl = document.querySelector('[data-field="final-note"]');
  const note = noteEl ? noteEl.value : '';
  State.setState({
    finalSuspect: s.pendingSuspect,
    finalNote: note,
    phase: 'reveal'
  });
}

app.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;
  const s = State.getState();

  switch (action) {
    case 'start':
      startScene('set1');
      break;
    case 'advance':
      advance();
      break;
    case 'exit-room':
      exitEarly();
      break;
    case 'enter-room':
      startScene(`room:${target.dataset.disciple}`);
      break;
    case 'select-suspect':
      State.setState({ pendingSuspect: target.dataset.disciple });
      break;
    case 'submit-log':
      submitLog(s);
      break;
    case 'open-record':
      State.setState({ phase: 'record', recordReturn: s.phase });
      break;
    case 'close-record':
      State.setState({ phase: s.recordReturn || 'rooms', recordReturn: null });
      break;
    case 'go-verdict':
      State.setState({ phase: 'verdict', pendingSuspect: null });
      break;
    case 'back-to-rooms':
      State.setState({ phase: 'rooms', pendingSuspect: null });
      break;
    case 'submit-verdict':
      submitVerdict(s);
      break;
    case 'reset':
      if (confirm('确定要重新开始吗？所有进度将清除。')) {
        State.reset();
      }
      break;
  }
});

app.addEventListener('input', (e) => {
  const target = e.target;
  if (target.dataset.field === 'log-note') {
    State.setState({ pendingNote: target.value });
  }
});

State.subscribe(render);
render();
