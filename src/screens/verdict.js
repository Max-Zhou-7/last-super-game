import { getAllDisciples, getDisciple } from '../content.js';

export function render(state) {
  const disciples = getAllDisciples();
  return `
    <div class="screen verdict">
      <header>
        <h1>最终判断</h1>
        <div class="actions">
          <button data-action="back-to-rooms">返回继续调查</button>
          <button data-action="open-record">查看记录</button>
        </div>
      </header>

      <p class="hint">综合两次记录与所有问话，写下你的最终判断。</p>

      ${renderLogSummary('第一次记录', state.log1)}
      ${renderLogSummary('第二次记录', state.log2)}

      <h3>谁是出卖阿耶的人？</h3>
      <div class="suspects">
        ${disciples.map(d => `
          <button class="suspect-pick ${state.pendingSuspect === d.id ? 'selected' : ''}"
                  data-action="select-suspect"
                  data-disciple="${d.id}">
            <div class="name">${d.name}</div>
            <div class="role">${d.title}</div>
          </button>
        `).join('')}
      </div>

      <div class="log-note">
        <label>你的推理（可选）</label>
        <textarea data-field="final-note" placeholder="把你想说的话写下来——你看到的细节、矛盾、动机……"></textarea>
      </div>

      <button class="primary"
              data-action="submit-verdict"
              ${state.pendingSuspect ? '' : 'disabled'}>
        ${state.pendingSuspect ? '提交最终判断' : '请先选一个最终怀疑对象'}
      </button>
    </div>
  `;
}

function renderLogSummary(title, entry) {
  if (!entry || !entry.suspectId) {
    return `<div class="verdict-log-summary"><strong>${title}：</strong> 未记录</div>`;
  }
  const d = getDisciple(entry.suspectId);
  const name = d ? d.name : entry.suspectId;
  const note = entry.note ? ` — "${entry.note}"` : '';
  return `<div class="verdict-log-summary"><strong>${title}：</strong> ${name}${note}</div>`;
}
