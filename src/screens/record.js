import { getDisciple } from '../content.js';

export function render(state) {
  return `
    <div class="screen record">
      <header>
        <h1>调查记录</h1>
        <button data-action="close-record">返回</button>
      </header>
      <p class="hint">两次自由记录留下的痕迹。一会儿做最终判断时会用得上。</p>
      ${renderEntry('第一次记录（自由陈述之后）', state.log1)}
      ${renderEntry('第二次记录（冲突激化之后）', state.log2)}
    </div>
  `;
}

function renderEntry(title, entry) {
  if (!entry || !entry.suspectId) {
    return `
      <div class="record-entry empty">
        <h3>${title}</h3>
        <p>尚未记录。</p>
      </div>
    `;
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
