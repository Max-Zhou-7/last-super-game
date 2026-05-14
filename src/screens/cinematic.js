import { getScene, getDisciple } from '../content.js';

export function render(state) {
  const scene = getScene(state.currentScene);
  if (!scene || !scene.lines || scene.lines.length === 0) {
    return `<div class="screen"><p>场景缺失：${state.currentScene}</p></div>`;
  }
  const idx = Math.min(state.currentLineIndex, scene.lines.length - 1);
  const line = scene.lines[idx];
  const total = scene.lines.length;
  const isRoom = state.currentScene.startsWith('room:');
  const discipleId = isRoom ? state.currentScene.split(':')[1] : null;
  const disciple = discipleId ? getDisciple(discipleId) : null;

  const headerTitle = isRoom
    ? (disciple ? `${disciple.name} 的房间` : '房间')
    : (scene.title || '');
  const headerSubtitle = isRoom
    ? (disciple?.title || '')
    : (scene.subtitle || '');

  const speakerClass =
    line.speaker === '玩家' ? 'player' :
    line.speaker === 'narrator' || line.speaker === '旁白' ? 'narrator' : '';

  const isLastLine = idx >= total - 1;

  return `
    <div class="screen cinematic">
      <header>
        <div>
          <h2>${headerTitle}</h2>
          ${headerSubtitle ? `<div class="scene-subtitle">${headerSubtitle}</div>` : ''}
        </div>
        ${isRoom ? `<button data-action="exit-room">离开房间</button>` : ''}
      </header>
      <div class="stage">
        ${line.speaker && line.speaker !== 'narrator' && line.speaker !== '旁白' ? `
          <div class="speaker ${speakerClass}">${line.speaker}</div>
        ` : ''}
        <div class="text ${speakerClass === 'narrator' ? 'narrator' : ''}">${line.text}</div>
      </div>
      <div class="cinematic-controls">
        <span class="cinematic-progress">${idx + 1} / ${total}</span>
        <button class="primary" data-action="advance">
          ${isLastLine ? '结束本幕' : '继续'}
        </button>
      </div>
    </div>
  `;
}
