import { getAllDisciples } from '../content.js';

export function render(state) {
  const disciples = getAllDisciples();
  return `
    <div class="screen rooms">
      <header>
        <h1>走廊</h1>
        <div class="actions">
          <button data-action="open-record">查看记录</button>
          <button class="primary" data-action="go-verdict">做出最终判断</button>
          <button class="ghost" data-action="reset">重置</button>
        </div>
      </header>
      <p class="hint">大家散到了各自的房间。你可以一间一间走访。每个房间里只有你和那个人。</p>
      <div class="rooms-grid">
        ${disciples.map(d => renderDoor(d, state)).join('')}
      </div>
    </div>
  `;
}

function renderDoor(d, state) {
  const visited = (state.roomsVisited || []).includes(d.id);
  return `
    <button class="door ${visited ? 'visited' : ''}"
            data-action="enter-room"
            data-disciple="${d.id}">
      <div class="door-icon">🚪</div>
      <div class="door-name">${d.name}</div>
      <div class="door-role">${d.title}</div>
      <div class="door-status">${visited ? '已问过 · 可再次进入' : '尚未问过'}</div>
    </button>
  `;
}
