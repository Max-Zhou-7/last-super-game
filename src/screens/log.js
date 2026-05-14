import { getAllDisciples } from '../content.js';

export function render(state) {
  const disciples = getAllDisciples();
  const isLog1 = state.phase === 'log1';
  const title = isLog1 ? '第一次记录' : '第二次记录';
  const prompt = isLog1
    ? '听完第一轮大家的自由陈述，谁让你最在意？把直觉记下来——后面会用得上。'
    : '气氛已经变了。经过这一轮冲突，你的怀疑有没有变？再记一次。';

  return `
    <div class="screen log">
      <header>
        <h1>${title}</h1>
      </header>
      <p class="hint">${prompt}</p>

      <h3>你怀疑谁？</h3>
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
        <label>为什么？（可选，几句话即可）</label>
        <textarea data-field="log-note" placeholder="比如：他说话太急；他离席的时间对不上；他主动指向别人……">${state.pendingNote || ''}</textarea>
      </div>

      <button class="primary"
              data-action="submit-log"
              ${state.pendingSuspect ? '' : 'disabled'}>
        ${state.pendingSuspect ? '提交记录' : '请先选一个怀疑对象'}
      </button>
    </div>
  `;
}
