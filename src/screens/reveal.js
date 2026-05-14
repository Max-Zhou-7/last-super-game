import { getDisciple, getEnding } from '../content.js';

const TRUE_KILLER = 'judas';

export function render(state) {
  const ending = getEnding();
  const finalPick = state.finalSuspect ? getDisciple(state.finalSuspect) : null;
  const correct = state.finalSuspect === TRUE_KILLER;
  const trueKiller = getDisciple(TRUE_KILLER);

  return `
    <div class="screen reveal">
      <h1>真相</h1>

      <div class="killer-block ${correct ? 'correct' : ''}">
        <div class="verdict-label">你的最终判断</div>
        <div class="killer-name">${finalPick ? finalPick.name : '—'}</div>
        ${state.finalNote ? `<p>"${state.finalNote}"</p>` : ''}
      </div>

      <div class="killer-block">
        <div class="verdict-label">真凶</div>
        <div class="killer-name">${trueKiller.name}</div>
        <p>${ending.killerReveal}</p>
      </div>

      <div class="process-record">
        <h3>你的调查过程</h3>
        ${renderLog('第一次记录', state.log1)}
        ${renderLog('第二次记录', state.log2)}
        ${renderLog('最终判断', { suspectId: state.finalSuspect, note: state.finalNote })}
      </div>

      <div class="epilogue">
        ${ending.paragraphs.map(p => `<p>${p}</p>`).join('')}
      </div>

      <button class="primary" data-action="reset">再玩一次</button>
    </div>
  `;
}

function renderLog(title, entry) {
  if (!entry || !entry.suspectId) {
    return `<div class="record-entry empty"><h3>${title}</h3><p>未记录</p></div>`;
  }
  const d = getDisciple(entry.suspectId);
  return `
    <div class="record-entry">
      <h3>${title}</h3>
      <div class="pick">${d ? d.name : entry.suspectId}</div>
      ${entry.note ? `<div class="note">"${entry.note}"</div>` : ''}
    </div>
  `;
}
