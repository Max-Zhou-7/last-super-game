# 最后的晚餐 · 调查员手记

A single-player interactive detective game. After "阿耶" (a Jesus-analog) is arrested, six suspects gather in a safe house. The player investigates across four sets, with Dallas Willard's 5-layer model woven into the writing (not surfaced as UI).

## Flow

1. **Set 1 · 自由陈述** — All six speak briefly. Linear cinematic, one line at a time.
2. **第一次记录** — Player picks who they suspect + optional note.
3. **Set 2 · 冲突激化** — Tension breaks open. Linear cinematic.
4. **第二次记录** — Player picks again. Have suspicions shifted?
5. **Set 3 · 走廊** — Each disciple is in their own room. Player picks which to visit.
6. **Set 4 · 房间对话** — Linear cinematic per room. Can leave early.
7. **最终判断** — Final pick; both prior records shown for reference.
8. **真相** — Reveal + full process record.

## How to run

ES modules require a local server.

- **Easiest (Windows):** double-click `start.bat`. Requires Python.
- Python: `python -m http.server 8000` → <http://localhost:8000>
- Node: `npx serve`
- VS Code: "Live Server" extension → right-click `index.html`

## Structure

```
src/                  engine
  main.js               bootstrap + event delegation
  state.js              state + localStorage
  scene.js              linear scene runner (advance, exit early)
  content.js            content loader
  screens/              one render() per phase
    intro / cinematic / log / rooms / record / verdict / reveal
  styles.css

content/              writing (edit freely)
  intro.js
  set1.js               first group scene
  set2.js               escalation scene (stub — fill in)
  ending.js             final reveal text
  disciples/*.js        per-disciple room conversation
```

## Line shape

Every scene is a flat array of lines:

```js
{ speaker: '彼得', text: '...' }      // shown with accent color
{ speaker: '玩家', text: '...' }      // shown in player blue
{ speaker: '旁白', text: '...' }      // narrator — italic, muted
```

A disciple's room uses the same shape:

```js
// content/disciples/peter.js
export default {
  id: 'peter',
  name: '西门彼得',
  title: '团队二把手 · 冲动型领袖',
  room: {
    subtitle: '门没关好，屋里有把刀',
    lines: [
      { speaker: '彼得', text: '...' },
      { speaker: '玩家', text: '...' }
    ]
  }
};
```

## Currently provided

- **Set 1** — all 6 disciples ✓
- **Set 4 conversations** — 犹大, 西门彼得, 多马 ✓
- **Set 2** — stub `[占位]`
- **Set 4** — 马太, 约翰, 腓力 are stubs `[占位]`

Replace `[占位]` lines with your writing — same array shape.

## Future: branching dialog

Set 4 conversations are linear cinematics for now. When you want to add player choices, replace a disciple's `room.lines` with a `room.nodes` node graph. The engine layer for branching can be re-added then.

## Reset progress

Click "清除存档" on the intro screen, or "重置" on the rooms screen. Or clear `localStorage` for the page.
