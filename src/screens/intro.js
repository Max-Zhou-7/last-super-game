import { getIntro } from '../content.js';

export function render(state) {
  const intro = getIntro();
  return `
    <div class="screen intro">
      <h1>${intro.title}</h1>
      <p class="subtitle">${intro.subtitle}</p>
      ${intro.paragraphs.map(p => `<p>${p}</p>`).join('')}
      <div class="briefing">
        <h3>调查流程</h3>
        <ol>
          <li>第一幕 · 大家在客厅里聊起这件事，气氛尚可</li>
          <li>记录你的第一印象：谁最可疑？</li>
          <li>第二幕 · 讨论激化，开始互相指责</li>
          <li>再次记录：你的怀疑有没有变化？</li>
          <li>大家散到各自房间。你逐间走访，私下问话</li>
          <li>最终判断：综合两次记录与所有问话，指出凶手</li>
        </ol>
      </div>
      <button class="primary" data-action="start">开始调查</button>
      <button class="ghost" data-action="reset">清除存档</button>
    </div>
  `;
}
