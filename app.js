/* global COURSE, ORIGINAL_DATA, OPT_PRACTICE, BEGINNER, PREREQ, PREREQ_MAP, COURSE_META, GRAD_GUIDE, MathRender, VISUALS */
'use strict';

const STORAGE_KEY = 'rp_learning_v2';
const chapterId = Number(document.body.dataset.chapter || 0);
const pageKind = document.body.dataset.page || 'home';
const currentChapter = COURSE.find(chapter => chapter.id === chapterId);

let canSave = true;
const learning = { lessons: {}, quizzes: {}, drafts: {}, solved: {}, tour: {}, prereqs: {}, last: null };
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  if (saved && typeof saved === 'object') {
    for (const key of ['lessons', 'quizzes', 'drafts', 'solved', 'tour', 'prereqs']) {
      if (saved[key] && typeof saved[key] === 'object' && !Array.isArray(saved[key])) {
        learning[key] = saved[key];
      }
    }
    if (saved.last && typeof saved.last === 'object') learning.last = saved.last;
  }
} catch {
  canSave = false;
}

const shownSteps = {};
const selectedQuiz = {};
let activePrereqId = null;

const escapeHtml = MathRender.escapeHtml;
const stochastic = COURSE.filter(c => c.id <= 5);
const extraReading = COURSE.filter(c => c.id >= 6 && c.id <= 8);
const optimization = COURSE.filter(c => c.id >= 100);
const syllabus = [...stochastic, ...optimization];
const sectionNames = ['基础工具与算法（无约束）', '模型拟合与最优性条件', '约束优化算法'];
const subjectGroups = [
  { name: '随机过程', chapters: stochastic },
  { name: '优化基础', chapters: optimization }
];

const firstPass = [
  [1, 0, '摸到红球的机会有多大？'],
  [1, 1, '平均分一样，抽起来也一样吗？'],
  [2, 0, '看懂随时间变化的一次记录'],
  [3, 0, '估算一刻钟会来几辆车'],
  [4, 0, '说清现在处在哪个状态'],
  [4, 1, '把下一步的去向填进一行'],
  [5, 0, '估一估机器一分钟内坏掉的机会'],
  [5, 1, '跟着两条出路填一行 Q 矩阵'],
  [100, 0, '挑出合格又省钱的服务速度'],
  [101, 0, '比较三种备货方案'],
  [101, 1, '试着只调一个数，看看费用的变化'],
  [101, 3, '选一个方向，试走一小步']
];

const questionLessons = {
  '2.1': [1], '2.4': [4], '2.7': [4], '2.9': [4],
  '3.1': [3, 3], '3.2': [3], '3.3': [1, 2], '3.4': [2], '3.5': [2, 3], '3.6': [2, 2],
  '3.7': [5], '3.8': [3, 3], '3.9': [4], '3.10': [5], '3.11': [6],
  '4.1': [1, 2], '4.2': [0], '4.4': [0], '4.6': [2, 3], '4.7': [3], '4.12': [4],
  '4.13': [5], '4.14': [5], '4.15': [4], '4.17': [4, 4],
  '5.2': [3], '5.3': [4, 4], '5.4': [5], '5.6': [5],
  '6.1': [1], '6.3': [2], '6.4': [2], '6.7': [3],
  '7.2': [1], '7.3': [3], '7.5': [2], '7.6': [4], '7.7': [2], '7.10': [4],
  '8.1': [1], '8.3': [2], '8.4': [4]
};

function chapterPractice(id) {
  if (typeof ORIGINAL_DATA !== 'undefined' && ORIGINAL_DATA[id]) {
    return { data: ORIGINAL_DATA[id], isTex: false, kindLabel: '原题练习' };
  }
  if (typeof OPT_PRACTICE !== 'undefined' && OPT_PRACTICE[id]) {
    return { data: OPT_PRACTICE[id], isTex: true, kindLabel: '手算大题' };
  }
  return null;
}

function renderPracticeText(str, isTex) {
  return isTex ? MathRender.renderInlineText(str) : MathRender.prettifyHtml(str);
}

function priorityClass(priority) {
  if (priority === 'core' || priority === '必考大题') return 'badge-core';
  if (priority === 'high' || priority === '高频计算') return 'badge-high';
  if (priority === 'extra' || priority === '拓展理解' || priority === '课外参考') return 'badge-extra';
  return 'badge-concept';
}

function priorityBadge(label, priorityKey) {
  return `<span class="badge ${priorityClass(priorityKey || label)}">${escapeHtml(label)}</span>`;
}

function chapterMeta(id) {
  return (typeof COURSE_META !== 'undefined' && COURSE_META.chapters && COURSE_META.chapters[id]) || {
    priority: 'concept',
    priorityLabel: '概念理解',
    bigPicture: '',
    examFocus: []
  };
}

function chapterLabel(chapter) {
  if (chapter.id === 1) return '预备知识';
  if (chapter.id === 100) return '衔接课';
  if (chapter.id > 100) return '讲义 ' + String(chapter.id - 100).padStart(2, '0');
  return '第 ' + chapter.id + ' 章';
}

function sectionTitle(chapter) {
  return chapter.id === 1 ? chapter.title : chapterLabel(chapter) + ' · ' + chapter.title;
}

function chapterFile(id) {
  if (id === 1) return '预备知识.html';
  if (id === 100) return '优化基础_入门.html';
  if (id > 100) return '优化基础_' + String(id - 100).padStart(2, '0') + '.html';
  return '随机过程_刷题台_第' + id + '章.html';
}

function inMainCourse(chapter) { return chapter.id <= 5 || chapter.id >= 100; }

function followingChapter(chapter) {
  const index = syllabus.indexOf(chapter);
  return index >= 0 ? syllabus[index + 1] : null;
}

function lessonKey(id, index) { return `${id}.${index}`; }

function chapterProgress(chapter) {
  return chapter.lessons.filter((lesson, index) => learning.lessons[lessonKey(chapter.id, index)]).length;
}

function writeProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(learning)); }
  catch { canSave = false; }
  updateSaveStatus();
}

function updateSaveStatus() {
  const status = document.getElementById('save-status');
  if (!status) return;
  status.textContent = canSave ? '学习进度与草稿保存在当前浏览器。' : '浏览器暂时无法保存进度，请另行保留草稿。';
  status.classList.toggle('save-warning', !canSave);
}

function tourHref(position) {
  const [id, index] = firstPass[position];
  return chapterFile(id) + '#lesson=' + index + '&tour=1';
}

function tourKey(position) {
  const [id, index] = firstPass[position];
  return lessonKey(id, index);
}

function firstUnfinishedStop() {
  return firstPass.findIndex((stop, i) => !learning.tour[tourKey(i)]);
}

function navEntry(chapter, query) {
  const active = chapter === currentChapter;
  const activeLesson = Number(query.get('lesson') || 0);
  const meta = chapterMeta(chapter.id);
  const dot = `<span class="prio-dot ${priorityClass(meta.priority)}" title="${escapeHtml(meta.priorityLabel)}"></span>`;
  const link = `<a class="chapter-nav ${active ? 'active' : ''}" href="${chapterFile(chapter.id)}">${dot}${escapeHtml(sectionTitle(chapter))}</a>`;
  if (!active) return link;
  const items = chapter.lessons.map((lesson, i) => {
    const selected = activeLesson === i && !query.has('practice');
    const mark = learning.lessons[lessonKey(chapter.id, i)] ? '✓' : '·';
    return `<li><a href="#lesson=${i}"${selected ? ' class="active" aria-current="page"' : ''}><span class="done-dot">${mark}</span>${escapeHtml(lesson.title)}</a></li>`;
  }).join('');
  return link + `<ul class="side-lessons">${items}</ul>`;
}

function renderNavigation() {
  const query = new URLSearchParams(location.hash.slice(1));
  const nav = subjectGroups.map(group =>
    `<details class="nav-group group-menu" ${group.chapters.includes(currentChapter) ? 'open' : ''}><summary>${group.name}</summary>${group.chapters.map(chapter => navEntry(chapter, query)).join('')}</details>`
  ).join('');
  const archiveOpen = currentChapter && !inMainCourse(currentChapter);
  const prereqDone = PREREQ.filter(p => learning.prereqs[p.id]).length;
  document.getElementById('chapter-navigation').innerHTML =
    `<a class="chapter-nav side-prereq ${pageKind === 'prereq' ? 'active' : ''}" href="考研旧知速醒.html">考研旧知速醒 <small>(${prereqDone}/${PREREQ.length})</small></a>` +
    `<a class="chapter-nav side-mindmap" href="最优化决策树思维导图.html">最优化决策树导图 <small>12讲分叉</small></a>` +
    nav +
    `<details class="extra-nav"${archiveOpen ? ' open' : ''}><summary>课外参考 · 第 6—8 章</summary>${extraReading.map(chapter => navEntry(chapter, query)).join('')}</details>` +
    `<details class="extra-nav"><summary>生活化入门 12 站</summary><a class="chapter-nav" href="${tourHref(Math.max(0, firstUnfinishedStop()))}">继续生活化入门路线</a></details>`;
}

function shell() {
  document.body.innerHTML = `<a class="skip" href="#main">跳到正文</a>
    <header class="topbar"><a class="brand" href="index.html">应用数学 <small>研究生期末备考版</small></a>
      <nav class="toplinks" aria-label="工具">
        <a href="考研旧知速醒.html"${pageKind === 'prereq' ? ' class="active"' : ''}>考研旧知速醒</a>
        <a href="最优化决策树思维导图.html">最优化决策树</a>
        <a class="optional" href="随机过程_期末不挂科计划.html"${pageKind === 'plan' ? ' class="active"' : ''}>备考路线</a>
        <a href="随机过程公式速查表.html"${pageKind === 'formulas' ? ' class="active"' : ''}>公式与符号</a>
        <a href="随机过程_刷题清单.html"${pageKind === 'questions' ? ' class="active"' : ''}>大题练习</a>
        <button class="mobile-menu" aria-expanded="false" aria-controls="sidebar" data-action="menu">目录</button>
      </nav></header>
    <div class="layout"><aside class="sidebar" id="sidebar" aria-label="章节目录"><div class="side-inner"><p class="side-title">学习目录</p><div id="chapter-navigation"></div><div class="side-bottom"><p id="save-status"></p></div></div></aside><main id="main" tabindex="-1"></main></div>`;
  renderNavigation();
  updateSaveStatus();
}

function nextLesson() {
  for (const chapter of syllabus) {
    const index = chapter.lessons.findIndex((lesson, i) => !learning.lessons[lessonKey(chapter.id, i)]);
    if (index >= 0) return { chapter, index };
  }
  return null;
}

function lessonHref(item) { return chapterFile(item.chapter.id) + '#lesson=' + item.index; }

function roadmapHtml() {
  const rm = COURSE_META.roadmap;
  const stochNodes = rm.stochastic.map((node, idx) => {
    const ch = COURSE.find(c => c.id === node.id);
    const meta = chapterMeta(node.id);
    return `${idx > 0 ? '<div class="roadmap-arrow" aria-hidden="true">→</div>' : ''}
      <a class="roadmap-node" href="${chapterFile(node.id)}">
        <div class="row spread">${priorityBadge(meta.priorityLabel, meta.priority)}<span class="tiny muted">${chapterLabel(ch)}</span></div>
        <strong>${escapeHtml(ch.title)}</strong>
        <p>${escapeHtml(node.role)}</p>
      </a>`;
  }).join('');

  const optRoots = rm.optRoots.map(root => {
    const cards = root.nodes.map(n => {
      const ch = COURSE.find(c => c.id === n.id);
      const meta = chapterMeta(n.id);
      return `<a class="roadmap-leaf" href="${chapterFile(n.id)}">
        <div class="row spread"><span>${chapterLabel(ch)} · ${escapeHtml(ch.title)}</span>${priorityBadge(meta.priorityLabel, meta.priority)}</div>
        <div class="tiny muted">${escapeHtml(n.note)}</div>
      </a>`;
    }).join('');
    return `<div class="roadmap-branch">
      <div class="branch-head"><strong>${escapeHtml(root.rootTitle)}</strong><code>${escapeHtml(root.rootFormula)}</code></div>
      <div class="branch-leaves">${cards}</div>
    </div>`;
  }).join('');

  return `<section class="panel roadmap-panel">
    <div class="row spread">
      <div><h2>双主线知识演化脉络</h2><p class="small muted">先看清各章方法是如何一步步演化出来的，避免把 81 节拆成零散孤岛。</p></div>
      <div class="roadmap-tabs" role="tablist">
        <button type="button" class="tab-btn active" data-rm-tab="stoch">随机过程 (1→5 章)</button>
        <button type="button" class="tab-btn" data-rm-tab="opt">优化基础 (双根演化树)</button>
      </div>
    </div>
    <div id="rm-pane-stoch" class="roadmap-flow">${stochNodes}</div>
    <div id="rm-pane-opt" class="roadmap-trees" hidden>${optRoots}</div>
  </section>`;
}

function studyPlanHtml(openDefault) {
  const items = COURSE_META.studyPlan.map((wk, idx) => `
    <div class="week-card">
      <div class="week-num">Week ${idx + 1}</div>
      <div class="week-body">
        <h3>${escapeHtml(wk.week)}</h3>
        <p class="small muted">${escapeHtml(wk.goal)}</p>
        <ul class="week-tasks">${wk.tasks.map(t => `<li><a href="${t.href}">${escapeHtml(t.label)}</a></li>`).join('')}</ul>
      </div>
    </div>`).join('');
  return `<details class="panel study-plan" ${openDefault ? 'open' : ''}>
    <summary>4 周稳扎稳打拿高分备考计划（点击展开）</summary>
    <div class="week-grid">${items}</div>
  </details>`;
}

function chapterCard(chapter) {
  const meta = chapterMeta(chapter.id);
  const done = chapterProgress(chapter);
  const prac = chapterPractice(chapter.id);
  return `<div class="chapter-card">
    <div class="row spread"><span class="chapter-label">${chapter.id === 1 ? '基础工具' : chapterLabel(chapter)}</span>${priorityBadge(meta.priorityLabel, meta.priority)}</div>
    <h3><a href="${chapterFile(chapter.id)}">${escapeHtml(chapter.title)}</a></h3>
    <p>${escapeHtml(meta.bigPicture || chapter.description)}</p>
    <footer class="row spread">
      <span>${done} / ${chapter.lessons.length} 节已掌握</span>
      ${prac ? `<a class="small" href="${chapterFile(chapter.id)}#practice=1">${prac.kindLabel} (${prac.data.questions.length}题)</a>` : ''}
    </footer>
  </div>`;
}

function optList() {
  const groups = [
    optimization.filter(c => c.id >= 100 && c.id <= 106),
    optimization.filter(c => c.id === 107 || c.id === 108),
    optimization.filter(c => c.id >= 109)
  ];
  return groups.map((chapters, i) => `<section class="topic-list"><h3>${sectionNames[i]}</h3>` +
    chapters.map(c => {
      const meta = chapterMeta(c.id);
      const prac = chapterPractice(c.id);
      return `<div class="topic-row">
        <a class="topic-main" href="${chapterFile(c.id)}">
          <span>${chapterLabel(c)}</span>
          <strong>${escapeHtml(c.title)} ${priorityBadge(meta.priorityLabel, meta.priority)}</strong>
          <small>${chapterProgress(c)} / ${c.lessons.length} 节</small>
        </a>
        ${prac ? `<a class="topic-prac" href="${chapterFile(c.id)}#practice=1">大题(${prac.data.questions.length})</a>` : '<span class="topic-prac muted">—</span>'}
      </div>`;
    }).join('') + `</section>`).join('');
}

function archiveLinks() {
  return `<details class="help extras"><summary>课外参考 · 随机过程第 6—8 章（平稳过程 / 谱分析 / 时间序列）</summary>
    <div class="archive-grid">${extraReading.map(c => `<a href="${chapterFile(c.id)}">${escapeHtml(sectionTitle(c))} · ${chapterProgress(c)}/${c.lessons.length}节</a>`).join('')}</div>
  </details>`;
}

function renderHome() {
  document.title = '应用数学 · 研究生期末备考首页';
  const next = nextLesson();
  const lastChapter = syllabus.find(c => c.id === learning.last?.chapter);
  const lastIndex = learning.last?.index;
  const canResume = lastChapter && Number.isInteger(lastIndex) && lastChapter.lessons[lastIndex] && !learning.lessons[lessonKey(lastChapter.id, lastIndex)];
  const resume = canResume ? { chapter: lastChapter, index: lastIndex } : next;
  const total = syllabus.reduce((n, c) => n + c.lessons.length, 0);
  const done = syllabus.reduce((n, c) => n + chapterProgress(c), 0);
  const prereqDone = PREREQ.filter(p => learning.prereqs[p.id]).length;

  const resumeBlock = resume
    ? `<h2>${escapeHtml(resume.chapter.lessons[resume.index].title)}</h2><p>${escapeHtml(sectionTitle(resume.chapter))}</p><a class="start-link" href="${lessonHref(resume)}">${learning.last || done ? '继续学习这一节' : '从第 1 节开始'}</a>`
    : `<h2>主线全部小课已掌握</h2><p>可以进入刷题台集中演练手算大题与原题证明。</p><a class="start-link" href="随机过程_刷题清单.html">进入大题清单</a>`;

  document.getElementById('main').innerHTML = `
    <header class="home-head">
      <p class="eyebrow">应用数学 · 研究生期末系统备考版</p>
      <h1>随机过程与优化基础</h1>
      <p class="lead">告别过浅的文字故事与突兀跳步：用考研数学旧知唤醒打底，靠交互图解建立几何直觉，每节附清晰推导、考场 3 步套路与配套期末手算大题。</p>
    </header>
    <div class="home-start">
      <section class="resume-box">
        <div class="small muted">主线课程进度　${done} / ${total} 节（${Math.round(done / total * 100)}%）</div>
        ${resumeBlock}
      </section>
      <section class="bridge-box">
        <div class="small">考研知识久了有点生疏？先花 5 分钟激活工具箱</div>
        <h2>考研旧知速醒（${prereqDone} / ${PREREQ.length} 张已唤醒）</h2>
        <p>一阶 ODE 通解、二阶泰勒展开、二次型求导、全期望与指数无记忆性——用到哪张点哪张。</p>
        <a class="start-link" href="考研旧知速醒.html">打开考研旧知速醒卡</a>
      </section>
    </div>
    ${roadmapHtml()}
    ${studyPlanHtml(false)}
    <section class="section">
      <div class="row spread"><h2>随机过程（第 1—5 章）</h2><span class="small muted">含课本原题分步推导台</span></div>
      <div class="chapter-grid">${stochastic.map(chapterCard).join('')}</div>
    </section>
    <section class="section">
      <div class="row spread">
        <div><h2>优化基础（衔接课 + 讲义 01—12）</h2><span class="small muted">每讲新增期末经典手算大题与 PDF 页码直链</span></div>
        <a class="small-btn primary" style="text-decoration:none" href="最优化决策树思维导图.html">打开考场决策树导图 →</a>
      </div>
      ${optList()}
    </section>
    ${archiveLinks()}
    <details class="help"><summary>保留入口：原版“生活化入门 12 站”</summary><p>如果你想先看零基础生活直觉小问题，可以从这里进入：<a href="${tourHref(Math.max(0, firstUnfinishedStop()))}">打开入门路线</a>。</p></details>
    <footer class="page-footer">纯本地离线运行 · 学习进度、已唤醒卡片与练习草稿自动保存在当前浏览器。</footer>`;
}

function prereqCardHtml(item, inlineMode) {
  const checked = !!learning.prereqs[item.id];
  const formulasHtml = MathRender.renderFormulaBlocks(item.formulas);
  return `<article class="prereq-card ${checked ? 'is-awake' : ''}" data-prereq-card="${item.id}">
    <div class="row spread">
      <span class="badge badge-high">${escapeHtml(item.groupName)}</span>
      <label class="awake-toggle"><input type="checkbox" data-prereq-check="${item.id}" ${checked ? 'checked' : ''}><span>${checked ? '已唤醒 ✓' : '标记已唤醒'}</span></label>
    </div>
    <h3>${escapeHtml(item.title)}</h3>
    <p class="small muted">${MathRender.renderInlineText(item.oneLiner)}</p>
    ${formulasHtml}
    <div class="prereq-ex"><strong>秒懂微算例：</strong>${MathRender.renderInlineText(item.microExample)}</div>
    <div class="pitfall-inline"><strong>易忘红线：</strong>${MathRender.renderInlineText(item.pitfall)}</div>
    ${inlineMode ? '' : `<div class="tiny muted" style="margin-top:8px">常见于：${escapeHtml(item.usedIn)}</div>`}
  </article>`;
}

function renderPrereq() {
  document.title = '考研旧知 5 分钟速醒 · 应用数学';
  const doneCount = PREREQ.filter(p => learning.prereqs[p.id]).length;
  document.getElementById('main').innerHTML = `
    <header class="chapter-top">
      <div class="eyebrow">考研基础快速激活</div>
      <h1>考研旧知 5 分钟速醒库</h1>
      <p class="lead">针对“高数、线代、概率论学过但考研结束久了有点忘”的研究生设计。复习整门课前扫一遍，或在正课卡壳时就地点击唤醒。</p>
      <div class="row spread small muted"><span>已唤醒 ${doneCount} / ${PREREQ.length} 张工具卡</span><span>${Math.round(doneCount / PREREQ.length * 100)}%</span></div>
      <div class="progress"><span style="width:${doneCount / PREREQ.length * 100}%"></span></div>
    </header>
    <div class="filter-bar">
      <div class="filter-chips" role="group" aria-label="按学科筛选">
        <button type="button" class="chip active" data-prereq-filter="all">全部 (${PREREQ.length})</button>
        <button type="button" class="chip" data-prereq-filter="prob">概率论</button>
        <button type="button" class="chip" data-prereq-filter="calc">高数与微积分</button>
        <button type="button" class="chip" data-prereq-filter="la">线性代数</button>
      </div>
      <input type="search" id="prereq-search" class="search-box" placeholder="搜索关键词，如：泰勒、ODE、正定、全期望、KKT…">
    </div>
    <div id="prereq-grid" class="prereq-grid">${PREREQ.map(item => prereqCardHtml(item, false)).join('')}</div>`;
}

function renderFormulas() {
  document.title = '公式与跨章符号速查 · 应用数学';
  const conflictRows = COURSE_META.symbolConflicts.map(row => `
    <tr>
      <td class="sym-cell">${escapeHtml(row.symbol)}</td>
      <td>${row.meanings.map(m => `<div><strong>${escapeHtml(m.scope)}：</strong>${escapeHtml(m.meaning)}</div>`).join('')}</td>
      <td class="small muted">${escapeHtml(row.tip)}</td>
    </tr>`).join('');

  const sections = subjectGroups.map(group => `<h2 class="section">${group.name}</h2>` +
    group.chapters.map(chapter => {
      const meta = chapterMeta(chapter.id);
      return `<details class="panel reference formula-chapter" data-search-text="${escapeHtml(sectionTitle(chapter) + ' ' + chapter.lessons.map(l => l.title).join(' '))}">
        <summary>${escapeHtml(sectionTitle(chapter))} ${priorityBadge(meta.priorityLabel, meta.priority)}</summary>
        ${chapter.lessons.map((lesson, i) => {
          const guide = GRAD_GUIDE[lessonKey(chapter.id, i)];
          return `<div class="glossary-entry" data-entry-text="${escapeHtml(lesson.title + ' ' + (guide?.why || ''))}">
            <div class="row spread"><h3>${escapeHtml(lesson.title)}</h3><a class="small" href="${chapterFile(chapter.id)}#lesson=${i}">进入本节精讲 →</a></div>
            ${MathRender.renderFormulaBlocks(guide?.formulaBlocks, lesson.formula)}
          </div>`;
        }).join('')}
      </details>`;
    }).join('')).join('');

  document.getElementById('main').innerHTML = `
    <h1>公式与跨章符号防混淆表</h1>
    <p class="lead">先扫一眼两门课极易混用的 6 个高频符号（λ、μ、m(t)、B、H、Q），再按章节或关键词检索清晰公式。</p>
    <section class="panel">
      <h2>高频跨章同名符号防混淆表</h2>
      <div class="table-wrap"><table class="conflict-table">
        <thead><tr><th>符号</th><th>不同章节含义</th><th>考场区分口诀</th></tr></thead>
        <tbody>${conflictRows}</tbody>
      </table></div>
    </section>
    <div class="filter-bar">
      <input type="search" id="formula-search" class="search-box" placeholder="搜索章节或公式名，如：BFGS、KKT、泊松、平稳、牛顿…">
    </div>
    <div id="formula-sections">${sections}</div>
    <details class="help extras"><summary>原版静态速查表参考</summary><p><a href="原版公式速查表.html">打开原随机过程公式表（含第 6—8 章）</a></p></details>`;
}

function renderPlan() {
  document.title = '期末备考路线 · 应用数学';
  const next = nextLesson();
  document.getElementById('main').innerHTML = `
    <h1>研究生期末系统备考路线</h1>
    <p class="lead">按考频分级推进：先唤醒基础，再死磕必考大题章节，稳扎稳打拿高分。</p>
    ${next ? `<div class="panel row spread"><div><div class="small muted">下一节未掌握内容</div><strong>${escapeHtml(sectionTitle(next.chapter))} · ${escapeHtml(next.chapter.lessons[next.index].title)}</strong></div><a class="start-link" href="${lessonHref(next)}">继续学习</a></div>` : ''}
    ${roadmapHtml()}
    ${studyPlanHtml(true)}
    ${subjectGroups.map(group => `<section class="section"><h2>${group.name} · 考频与考点总览</h2><div class="resource-list">` +
      group.chapters.map(c => {
        const meta = chapterMeta(c.id);
        return `<a class="resource-item" href="${chapterFile(c.id)}">
          <div class="row spread"><h3>${escapeHtml(sectionTitle(c))}</h3>${priorityBadge(meta.priorityLabel, meta.priority)}</div>
          <p class="small muted">${escapeHtml(meta.bigPicture || c.description)}</p>
          ${meta.examFocus?.length ? `<div class="tiny"><strong>高频考点：</strong>${meta.examFocus.map(escapeHtml).join(' ｜ ')}</div>` : ''}
          <div class="small" style="margin-top:6px;color:var(--green)">${chapterProgress(c)} / ${c.lessons.length} 节已掌握</div>
        </a>`;
      }).join('') + `</div></section>`).join('')}
    ${archiveLinks()}`;
}

function renderQuestionList() {
  document.title = '期末大题练习清单 · 应用数学';
  const renderGroupList = (chapters) => chapters.map(c => {
    const prac = chapterPractice(c.id);
    if (!prac) return '';
    return `<details class="panel reference"><summary>${escapeHtml(sectionTitle(c))} <small class="muted">(${prac.data.questions.length} 道${prac.kindLabel})</small></summary><div class="resource-list">` +
      prac.data.questions.map(q => {
        const done = q.parts.filter((part, i) => learning.solved[q.id + '_' + i]).length;
        return `<a class="resource-item" href="${chapterFile(c.id)}#practice=1&question=${q.id}">
          <div class="row spread"><h3>习题 ${q.id}</h3><span class="small muted">${done} / ${q.parts.length} 小问已完成</span></div>
          <span>${renderPracticeText(q.stem.slice(0, 120) + (q.stem.length > 120 ? '…' : ''), prac.isTex)}</span>
        </a>`;
      }).join('') + `</div></details>`;
  }).join('');

  const checks = optimization.map(c => `<details class="panel reference"><summary>${escapeHtml(sectionTitle(c))} · 随堂自测</summary><div class="resource-list">` +
    c.lessons.map((l, i) => `<a class="resource-item" href="${chapterFile(c.id)}#lesson=${i}&check=1"><h3>${escapeHtml(l.title)}</h3><span>${MathRender.prettifyHtml(l.quiz.question)}</span></a>`).join('') + `</div></details>`).join('');

  document.getElementById('main').innerHTML = `
    <h1>期末刷题清单</h1>
    <h2 class="section">随机过程 · 课本原题（第 2—5 章）</h2>
    ${renderGroupList(stochastic)}
    <h2 class="section">优化基础 · 期末经典手算大题（讲义 01—12）</h2>
    <p class="small muted">专为备考补齐的手算题台，支持草稿自动保存、分步提示与全部展开核对。</p>
    ${renderGroupList(optimization)}
    <h2 class="section">优化基础 · 概念快检选择题</h2>
    ${checks}
    <h2 class="section">课外拓展原题（第 6—8 章）</h2>
    ${renderGroupList(extraReading)}`;
}

function chapterHeader(mode) {
  const count = chapterProgress(currentChapter);
  const meta = chapterMeta(currentChapter.id);
  const prac = chapterPractice(currentChapter.id);
  return `<header class="chapter-top">
    <div class="row spread">
      <div class="eyebrow">${chapterId >= 100 ? '优化基础 · ' + chapterLabel(currentChapter) : (inMainCourse(currentChapter) ? '随机过程 · ' : '课外参考 · ') + chapterLabel(currentChapter)}</div>
      ${priorityBadge(meta.priorityLabel, meta.priority)}
    </div>
    <h1>${escapeHtml(currentChapter.title)}</h1>
    <p class="lead">${escapeHtml(meta.bigPicture || currentChapter.description)}</p>
    <p class="prereq">前置基础：${escapeHtml(currentChapter.prerequisite)}</p>
    <div class="row spread small muted"><span>${count} / ${currentChapter.lessons.length} 节已掌握</span><span>${Math.round(count / currentChapter.lessons.length * 100)}%</span></div>
    <div class="progress" role="progressbar" aria-label="本章学习进度" aria-valuemin="0" aria-valuemax="${currentChapter.lessons.length}" aria-valuenow="${count}"><span style="width:${count / currentChapter.lessons.length * 100}%"></span></div>
  </header>
  <nav class="tabs" aria-label="学习模式">
    <a class="${mode === 'learn' ? 'active' : ''}" href="#lesson=0">精讲概念课</a>
    ${prac ? `<a class="${mode === 'practice' ? 'active' : ''}" href="#practice=1">${prac.kindLabel} (${prac.data.questions.length}题)</a>` : ''}
  </nav>`;
}

function symbolList(pairs) {
  return '<dl class="symbol-list">' + pairs.map(([name, meaning]) =>
    '<dt>' + MathRender.prettifyHtml(escapeHtml(name)) + '</dt><dd>' + MathRender.prettifyHtml(escapeHtml(meaning)) + '</dd>'
  ).join('') + '</dl>';
}

function quizFeedback(lesson, key, choice) {
  if (choice === lesson.quiz.correct) {
    return '<div class="feedback good"><strong>答对了！</strong> ' + MathRender.prettifyHtml(lesson.quiz.explain) + '</div>';
  }
  const nudge = BEGINNER[key]?.hint || '结合上方核心公式和考场 3 步套路再推一遍。';
  return '<div class="feedback retry"><strong>暂未命中，再检查一下：</strong> ' + MathRender.prettifyHtml(escapeHtml(nudge)) +
    '<details class="answer"><summary>查看完整解析</summary><p>' + MathRender.prettifyHtml(lesson.quiz.explain) + '</p></details></div>';
}

function fullQuiz(lesson, index, key) {
  const quiz = lesson.quiz;
  const chosen = selectedQuiz[key];
  const passed = learning.quizzes[key];
  const options = quiz.options.map((option, i) => {
    const active = chosen === i;
    return `<button class="choice ${active ? (i === quiz.correct ? 'correct' : 'wrong') : ''}" data-action="quiz" data-index="${index}" data-choice="${i}" aria-pressed="${active}"><span class="choice-letter">${String.fromCharCode(65 + i)}</span><span>${MathRender.prettifyHtml(option)}</span></button>`;
  }).join('');
  return `<section class="panel quiz" id="lesson-check" tabindex="-1">
    <h3>概念快检自测</h3>
    <p class="quiz-question">${MathRender.prettifyHtml(quiz.question)}</p>
    <div class="choices">${options}</div>
    <div id="quiz-feedback" aria-live="polite">${chosen === undefined ? (passed ? '<p class="small muted">这道题你曾经答对过，可以随时再练一遍。</p>' : '') : quizFeedback(lesson, key, chosen)}</div>
  </section>`;
}

function continueReading(index) {
  if (index + 1 < currentChapter.lessons.length) return '<a href="#lesson=' + (index + 1) + '">下一节：' + escapeHtml(currentChapter.lessons[index + 1].title) + ' →</a>';
  const prac = chapterPractice(currentChapter.id);
  if (prac) return '<a href="#practice=1">去做本章' + prac.kindLabel + ' →</a>';
  const next = followingChapter(currentChapter);
  return next ? '<a href="' + chapterFile(next.id) + '">进入下一章：' + escapeHtml(next.title) + ' →</a>' : '<a href="随机过程_期末不挂科计划.html">查看总备考路线</a>';
}

function renderPrereqBarHtml(prereqIds) {
  if (!Array.isArray(prereqIds) || !prereqIds.length) return '';
  const chips = prereqIds.map(id => {
    const item = PREREQ_MAP[id];
    if (!item) return '';
    const awake = !!learning.prereqs[id];
    const open = activePrereqId === id;
    return `<button type="button" class="prereq-chip ${open ? 'open' : ''} ${awake ? 'awake' : ''}" data-action="toggle-prereq" data-prereq="${id}">${awake ? '✓ ' : '⚡ '}${escapeHtml(item.title)}</button>`;
  }).join('');
  const drawer = activePrereqId && prereqIds.includes(activePrereqId) && PREREQ_MAP[activePrereqId]
    ? `<div class="prereq-drawer">${prereqCardHtml(PREREQ_MAP[activePrereqId], true)}</div>` : '';
  return `<section class="prereq-bar">
    <div class="row spread"><span class="small"><strong>用到这些考研旧知（点击原地弹出 3 行公式卡片，不用翻旧书）：</strong></span><a class="tiny" href="考研旧知速醒.html">全部 16 张工具卡 →</a></div>
    <div class="prereq-chips">${chips}</div>
    ${drawer}
  </section>`;
}

function renderLesson(index) {
  const lesson = currentChapter.lessons[index];
  const key = lessonKey(chapterId, index);
  const basic = BEGINNER[key];
  const guide = (typeof GRAD_GUIDE !== 'undefined' && GRAD_GUIDE[key]) || null;
  const query = new URLSearchParams(location.hash.slice(1));
  const pos = firstPass.findIndex(stop => stop[0] === chapterId && stop[1] === index);
  const tour = pos >= 0 && query.get('tour') === '1';

  if (inMainCourse(currentChapter) && !tour) {
    learning.last = { chapter: chapterId, index };
    writeProgress();
  }
  document.title = lesson.title + ' · 应用数学';

  const prac = chapterPractice(chapterId);
  const sourceHtml = currentChapter.source && lesson.page
    ? `<span class="source-pill">原讲义 ${escapeHtml(currentChapter.source)} · 第 ${lesson.page} 页</span>`
    : '';
  const shown = Math.min(shownSteps[key] || 1, lesson.example.length);
  const stepsHtml = lesson.example.slice(0, shown).map((step, i) =>
    `<div class="example-step"><span class="step-label">${i + 1}</span><div>${MathRender.prettifyHtml(step)}</div></div>`
  ).join('');

  const widgetKind = (guide && guide.widget) || lesson.widget || null;
  const widgetSection = widgetKind && typeof VISUALS !== 'undefined' ? VISUALS.html(widgetKind) : '';

  const derivationHtml = guide?.derivation?.length ? `
    <details class="help deriv-box">
      <summary>公式推导由来（补齐跳步，看懂为什么长这样）</summary>
      <div class="deriv-list">${guide.derivation.map(d =>
        `<div class="deriv-item"><span class="deriv-badge">${escapeHtml(d.badge)}</span><div>${MathRender.renderInlineText(d.text)}</div></div>`
      ).join('')}</div>
    </details>` : '';

  const analogHtml = basic ? `
    <details class="help analog-fold">
      <summary>备选通俗类比：${escapeHtml(basic.story.slice(0, 26))}…</summary>
      <p>${escapeHtml(basic.story)}</p>
      <p><strong>思考：</strong>${escapeHtml(basic.try)}</p>
      <p><strong>解答：</strong>${escapeHtml(basic.answer)}</p>
    </details>` : '';

  const templateHtml = guide ? `
    <section class="exam-grid">
      <div class="exam-card">
        <h3>考场 3 步解题套路</h3>
        <ol>${guide.examTemplate.map(step => `<li>${MathRender.renderInlineText(step)}</li>`).join('')}</ol>
      </div>
      <div class="pitfall-box">
        <h3>高频丢分红线</h3>
        <p>${MathRender.renderInlineText(guide.pitfall)}</p>
      </div>
    </section>` : '';

  const label = tour ? `入门路线 · 第 ${pos + 1} / ${firstPass.length} 站` : `${sectionTitle(currentChapter)} · 第 ${index + 1} / ${currentChapter.lessons.length} 节`;
  const completeBtnLabel = learning.lessons[key] ? '已掌握 ✓（继续下一节）' : '已掌握这一节，标记完成并继续';
  const advanceHtml = tour
    ? `<div class="tour-next"><button class="primary" data-action="tour-next" data-index="${pos}">${pos === firstPass.length - 1 ? '完成路线，回首页' : '继续下一站'}</button><a href="#lesson=${index}">切换到研究生精讲模式</a></div>`
    : `<button class="primary" data-action="complete" data-index="${index}">${completeBtnLabel}</button>`;

  const earlier = index > 0 ? `<a href="#lesson=${index - 1}">← 上一节</a>` : '<a href="index.html">← 返回首页</a>';

  document.getElementById('main').innerHTML = `
    ${chapterHeader('learn')}
    <article class="new-lesson" aria-labelledby="lesson-title">
      <div class="row spread lesson-meta-row">
        <div class="row">
          <span class="lesson-meta">${escapeHtml(label)}</span>
          ${guide ? priorityBadge(guide.importance) : ''}
          ${sourceHtml}
        </div>
        ${prac ? `<a class="small" href="#practice=1">直接去做本章${prac.kindLabel} →</a>` : ''}
      </div>
      <h2 id="lesson-title" class="lesson-h1">${escapeHtml(lesson.title)}</h2>

      ${renderPrereqBarHtml(guide?.prereqs)}

      <section class="panel why-box">
        <h3>来龙去脉与核心直觉</h3>
        <p>${MathRender.renderInlineText(guide ? guide.why : lesson.intro)}</p>
        ${guide ? `<p class="small muted">${MathRender.prettifyHtml(lesson.intro)}</p>` : ''}
        ${analogHtml}
      </section>

      ${widgetSection}

      <section class="panel formula-panel">
        <h3>核心公式与符号约定</h3>
        ${guide?.symbolWarn ? `<div class="symbol-warn">⚠ <strong>跨章符号提醒：</strong>${MathRender.renderInlineText(guide.symbolWarn)}</div>` : ''}
        ${MathRender.renderFormulaBlocks(guide?.formulaBlocks, lesson.formula)}
        ${symbolList(lesson.symbols)}
        ${derivationHtml}
      </section>

      <section class="panel example-panel">
        <div class="row spread">
          <h3>跟着手算一遍</h3>
          <div class="row">
            <button type="button" class="small-btn" data-action="example-all" data-index="${index}">${shown >= lesson.example.length ? '收起至第 1 步' : '一键全部展开'}</button>
          </div>
        </div>
        <div id="example-steps">${stepsHtml}</div>
        <div class="row example-controls">
          <button type="button" data-action="example" data-index="${index}" ${shown >= lesson.example.length ? 'disabled' : ''}>${shown >= lesson.example.length ? '算例已全部展开' : '展开下一步'}</button>
          <span class="small muted">${shown} / ${lesson.example.length} 步</span>
        </div>
      </section>

      ${templateHtml}

      ${fullQuiz(lesson, index, key)}

      <p class="recap"><strong>本节一句话复盘：</strong>${MathRender.prettifyHtml(lesson.recap)}</p>
      <div class="row spread">${advanceHtml}</div>
      <div class="lesson-footer">${tour ? (pos > 0 ? `<a href="${tourHref(pos - 1)}">← 上一站</a>` : '<a href="index.html">← 学习首页</a>') : earlier}${tour ? '' : continueReading(index)}</div>
    </article>`;

  if (widgetKind && typeof VISUALS !== 'undefined') VISUALS.init(widgetKind);
}

function legacyDraft(questionId, partIndex) {
  try {
    const legacy = JSON.parse(localStorage.getItem(`rp_ex${chapterId}_v1`) || '{}');
    return legacy[questionId]?.parts?.[partIndex]?.text || '';
  } catch { return ''; }
}

function linkedLesson(questionId, partIndex, partObj) {
  if (partObj && Number.isInteger(partObj.linkedLesson)) return partObj.linkedLesson;
  return questionLessons[questionId]?.[partIndex] ?? 0;
}

function renderPractice(questionId) {
  const prac = chapterPractice(chapterId);
  if (!prac) return renderLesson(0);
  const { data, isTex, kindLabel } = prac;
  const questions = data.questions;
  const question = questions.find(item => item.id === questionId) || questions[0];

  document.title = `习题 ${question.id} · ${currentChapter.title}`;
  document.getElementById('main').innerHTML = chapterHeader('practice') +
    `<p class="small muted">先写草稿（自动保存），卡壳时可点对应概念课回看套路与公式，也可以一键展开完整手算推导核对步骤。</p>
    <nav class="question-nav" aria-label="选择习题">${questions.map(item =>
      `<a href="#practice=1&question=${item.id}" class="${item.id === question.id ? 'active' : ''}">${item.id}${item.parts.every((part, i) => learning.solved[`${item.id}_${i}`]) ? ' ✓' : ''}</a>`
    ).join('')}</nav>
    <article class="panel">
      <div class="row spread"><span class="eyebrow">${kindLabel} · 习题 ${question.id}</span><span class="small muted">推荐星级：${'★'.repeat(question.stars || 2)}</span></div>
      <h2>题干与分步推导</h2>
      <div class="stem">${renderPracticeText(question.stem, isTex)}</div>
      ${question.parts.map((part, partIndex) => {
        const key = `${question.id}_${partIndex}`;
        const draft = learning.drafts[key] ?? legacyDraft(question.id, partIndex);
        const point = data.points[part.point];
        const lessonIndex = Math.min(linkedLesson(question.id, partIndex, part), currentChapter.lessons.length - 1);
        const shown = shownSteps[key] || 0;
        const allShown = shown >= part.steps.length;
        return `<section class="question-part">
          <div class="row spread">
            <h3>${escapeHtml(part.lab)} · ${renderPracticeText(part.ask, isTex)}</h3>
            <a class="small" href="#lesson=${lessonIndex}">回看对应概念课：${escapeHtml(currentChapter.lessons[lessonIndex].title)} →</a>
          </div>
          <details class="help"><summary>没思路？看第一步起手提示</summary><p>${renderPracticeText(part.steps[0], isTex)}</p></details>
          <label class="small" for="draft-${key}">手算草稿区（自动保存）</label>
          <textarea id="draft-${key}" data-draft="${key}" placeholder="在这里列出已知量、目标方程或第一步推导…">${escapeHtml(draft)}</textarea>
          <div class="draft-status" data-status="${key}">${draft ? '已读取上次草稿' : '输入时自动保存草稿'}</div>
          <div class="section">
            <div class="row spread">
              <h3>分步手算推导</h3>
              <button type="button" class="small-btn" data-action="problem-all" data-question="${question.id}" data-part="${partIndex}" data-total="${part.steps.length}">${allShown ? '收起推导' : '一键展开全部推导'}</button>
            </div>
            <div id="steps-${key}">${part.steps.slice(0, shown).map((step, i) =>
              `<div class="example-step"><span class="step-label">${i + 1}</span><div>${renderPracticeText(step, isTex)}</div></div>`
            ).join('')}</div>
            <div class="row example-controls">
              <button type="button" data-action="problem-step" data-question="${question.id}" data-part="${partIndex}" ${allShown ? 'disabled' : ''}>${allShown ? '推导已全部展开' : '看下一步推导'}</button>
              <span class="small muted">${Math.min(shown, part.steps.length)} / ${part.steps.length} 步</span>
            </div>
          </div>
          <details class="answer"><summary>查看最终答案</summary><div class="answer-body">${renderPracticeText(part.answer, isTex)}</div></details>
          ${point ? `<details class="help"><summary>核心考点回顾：${escapeHtml(point.t)}</summary><div class="answer-body">${renderPracticeText(point.b, isTex)}</div></details>` : ''}
          <label class="self-check"><input type="checkbox" data-solved="${key}" ${learning.solved[key] ? 'checked' : ''}><span>我已核对答案并能独立写出完整步骤。</span></label>
        </section>`;
      }).join('')}
    </article>
    ${followingChapter(currentChapter) ? `<div class="next-unit"><a class="start-link" href="${chapterFile(followingChapter(currentChapter).id)}">下一章：${escapeHtml(followingChapter(currentChapter).title)} →</a></div>` : ''}`;
}

function render() {
  renderNavigation();
  if (pageKind === 'home') return renderHome();
  if (pageKind === 'prereq') return renderPrereq();
  if (pageKind === 'formulas') return renderFormulas();
  if (pageKind === 'plan') return renderPlan();
  if (pageKind === 'questions') return renderQuestionList();
  if (!currentChapter) return renderHome();

  const query = new URLSearchParams(location.hash.slice(1));
  if (query.has('practice') && chapterPractice(chapterId)) return renderPractice(query.get('question'));
  const requested = Number(query.get('lesson') || 0);
  const index = Number.isInteger(requested) ? Math.max(0, Math.min(requested, currentChapter.lessons.length - 1)) : 0;
  renderLesson(index);
  if (query.has('check')) {
    requestAnimationFrame(() => {
      const check = document.getElementById('lesson-check');
      check?.focus({ preventScroll: true });
      check?.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  }
}

document.addEventListener('click', event => {
  // 首页/路线页演化脉络 Tab 切换
  const rmTab = event.target.closest('[data-rm-tab]');
  if (rmTab) {
    const target = rmTab.dataset.rmTab;
    document.querySelectorAll('[data-rm-tab]').forEach(b => b.classList.toggle('active', b === rmTab));
    const pStoch = document.getElementById('rm-pane-stoch');
    const pOpt = document.getElementById('rm-pane-opt');
    if (pStoch && pOpt) {
      pStoch.hidden = target !== 'stoch';
      pOpt.hidden = target !== 'opt';
    }
    return;
  }

  // 考研旧知专题页学科筛选
  const filterBtn = event.target.closest('[data-prereq-filter]');
  if (filterBtn) {
    document.querySelectorAll('[data-prereq-filter]').forEach(b => b.classList.toggle('active', b === filterBtn));
    filterPrereqCards();
    return;
  }

  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;

  if (action === 'menu') {
    const open = document.getElementById('sidebar').classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
    return;
  }

  if (action === 'toggle-prereq') {
    const pid = button.dataset.prereq;
    activePrereqId = activePrereqId === pid ? null : pid;
    const query = new URLSearchParams(location.hash.slice(1));
    const idx = Number(query.get('lesson') || 0);
    const guide = GRAD_GUIDE[lessonKey(chapterId, idx)];
    const container = document.querySelector('.prereq-bar');
    if (container && guide) {
      container.outerHTML = renderPrereqBarHtml(guide.prereqs);
    }
    return;
  }

  const index = Number(button.dataset.index);
  if (action === 'tour-next') {
    learning.tour[tourKey(index)] = true;
    writeProgress();
    if (index + 1 < firstPass.length) location.href = tourHref(index + 1);
    else location.href = 'index.html';
    return;
  }

  if (action === 'example') {
    const key = lessonKey(chapterId, index);
    const lesson = currentChapter.lessons[index];
    const nextCount = Math.min(lesson.example.length, (shownSteps[key] || 1) + 1);
    shownSteps[key] = nextCount;
    const stepsEl = document.getElementById('example-steps');
    stepsEl.innerHTML = lesson.example.slice(0, nextCount).map((step, i) =>
      `<div class="example-step"><span class="step-label">${i + 1}</span><div>${MathRender.prettifyHtml(step)}</div></div>`
    ).join('');
    button.disabled = nextCount >= lesson.example.length;
    button.textContent = button.disabled ? '算例已全部展开' : '展开下一步';
    button.nextElementSibling.textContent = `${nextCount} / ${lesson.example.length} 步`;
    const allBtn = document.querySelector('[data-action="example-all"]');
    if (allBtn) allBtn.textContent = nextCount >= lesson.example.length ? '收起至第 1 步' : '一键全部展开';
    return;
  }

  if (action === 'example-all') {
    const key = lessonKey(chapterId, index);
    const lesson = currentChapter.lessons[index];
    const cur = shownSteps[key] || 1;
    const nextCount = cur >= lesson.example.length ? 1 : lesson.example.length;
    shownSteps[key] = nextCount;
    document.getElementById('example-steps').innerHTML = lesson.example.slice(0, nextCount).map((step, i) =>
      `<div class="example-step"><span class="step-label">${i + 1}</span><div>${MathRender.prettifyHtml(step)}</div></div>`
    ).join('');
    button.textContent = nextCount >= lesson.example.length ? '收起至第 1 步' : '一键全部展开';
    const stepBtn = document.querySelector('[data-action="example"]');
    if (stepBtn) {
      stepBtn.disabled = nextCount >= lesson.example.length;
      stepBtn.textContent = stepBtn.disabled ? '算例已全部展开' : '展开下一步';
      stepBtn.nextElementSibling.textContent = `${nextCount} / ${lesson.example.length} 步`;
    }
    return;
  }

  if (action === 'quiz') {
    const choice = Number(button.dataset.choice);
    const key = lessonKey(chapterId, index);
    selectedQuiz[key] = choice;
    if (choice === currentChapter.lessons[index].quiz.correct) learning.quizzes[key] = true;
    writeProgress();
    const quiz = currentChapter.lessons[index].quiz;
    document.querySelectorAll('[data-action="quiz"]').forEach(option => {
      const selected = Number(option.dataset.choice) === choice;
      option.classList.toggle('correct', selected && choice === quiz.correct);
      option.classList.toggle('wrong', selected && choice !== quiz.correct);
      option.setAttribute('aria-pressed', String(selected));
    });
    document.getElementById('quiz-feedback').innerHTML = quizFeedback(currentChapter.lessons[index], key, choice);
    return;
  }

  if (action === 'complete') {
    learning.lessons[lessonKey(chapterId, index)] = true;
    writeProgress();
    if (index < currentChapter.lessons.length - 1) location.hash = `lesson=${index + 1}`;
    else if (chapterPractice(chapterId) && chapterId >= 2 && chapterId <= 4) location.hash = 'practice=1';
    else if (inMainCourse(currentChapter)) {
      const next = followingChapter(currentChapter);
      location.href = next ? chapterFile(next.id) : '随机过程_期末不挂科计划.html';
    } else {
      location.hash = 'practice=1';
    }
    return;
  }

  if (action === 'problem-step' || action === 'problem-all') {
    const key = `${button.dataset.question}_${button.dataset.part}`;
    if (action === 'problem-step') {
      shownSteps[key] = (shownSteps[key] || 0) + 1;
    } else {
      const total = Number(button.dataset.total || 0);
      shownSteps[key] = (shownSteps[key] || 0) >= total ? 0 : total;
    }
    const openDetails = Array.from(document.querySelectorAll('main details')).map(node => node.open);
    const scrollY = window.scrollY;
    renderPractice(button.dataset.question);
    document.querySelectorAll('main details').forEach((node, i) => { node.open = Boolean(openDetails[i]); });
    window.scrollTo(0, scrollY);
  }
});

function filterPrereqCards() {
  const activeChip = document.querySelector('[data-prereq-filter].active');
  const group = activeChip ? activeChip.dataset.prereqFilter : 'all';
  const q = (document.getElementById('prereq-search')?.value || '').trim().toLowerCase();
  document.querySelectorAll('#prereq-grid .prereq-card').forEach(card => {
    const item = PREREQ_MAP[card.dataset.prereqCard];
    if (!item) return;
    const matchGroup = group === 'all' || item.group === group;
    const text = (item.title + ' ' + item.oneLiner + ' ' + item.microExample + ' ' + item.usedIn).toLowerCase();
    const matchSearch = !q || text.includes(q);
    card.hidden = !(matchGroup && matchSearch);
  });
}

document.addEventListener('input', event => {
  if (event.target.id === 'prereq-search') {
    filterPrereqCards();
    return;
  }
  if (event.target.id === 'formula-search') {
    const q = event.target.value.trim().toLowerCase();
    document.querySelectorAll('#formula-sections .formula-chapter').forEach(det => {
      if (!q) {
        det.hidden = false;
        det.querySelectorAll('.glossary-entry').forEach(e => { e.hidden = false; });
        return;
      }
      const chText = (det.dataset.searchText || '').toLowerCase();
      let anyEntry = false;
      det.querySelectorAll('.glossary-entry').forEach(e => {
        const match = (e.dataset.entryText || '').toLowerCase().includes(q) || chText.includes(q);
        e.hidden = !match;
        if (match) anyEntry = true;
      });
      det.hidden = !anyEntry;
      if (anyEntry) det.open = true;
    });
    return;
  }
  if (!event.target.matches('[data-draft]')) return;
  const key = event.target.dataset.draft;
  learning.drafts[key] = event.target.value;
  writeProgress();
  const status = document.querySelector(`[data-status="${key}"]`);
  if (status) status.textContent = canSave ? '草稿已自动保存' : '草稿暂存于本次页面';
});

document.addEventListener('change', event => {
  if (event.target.matches('[data-prereq-check]')) {
    const pid = event.target.dataset.prereqCheck;
    learning.prereqs[pid] = event.target.checked;
    writeProgress();
    renderNavigation();
    if (pageKind === 'prereq') {
      const doneCount = PREREQ.filter(p => learning.prereqs[p.id]).length;
      const card = event.target.closest('.prereq-card');
      if (card) card.classList.toggle('is-awake', event.target.checked);
      const labelSpan = event.target.nextElementSibling;
      if (labelSpan) labelSpan.textContent = event.target.checked ? '已唤醒 ✓' : '标记已唤醒';
      const bar = document.querySelector('.chapter-top .progress span');
      const txt = document.querySelector('.chapter-top .row.spread.small.muted');
      if (bar) bar.style.width = `${doneCount / PREREQ.length * 100}%`;
      if (txt) txt.innerHTML = `<span>已唤醒 ${doneCount} / ${PREREQ.length} 张工具卡</span><span>${Math.round(doneCount / PREREQ.length * 100)}%</span>`;
    } else {
      const btn = document.querySelector(`[data-action="toggle-prereq"][data-prereq="${pid}"]`);
      if (btn && PREREQ_MAP[pid]) {
        btn.classList.toggle('awake', event.target.checked);
        btn.textContent = (event.target.checked ? '✓ ' : '⚡ ') + PREREQ_MAP[pid].title;
      }
      const labelSpan = event.target.nextElementSibling;
      if (labelSpan) labelSpan.textContent = event.target.checked ? '已唤醒 ✓' : '标记已唤醒';
    }
    return;
  }
  if (!event.target.matches('[data-solved]')) return;
  learning.solved[event.target.dataset.solved] = event.target.checked;
  writeProgress();
  const query = new URLSearchParams(location.hash.slice(1));
  const scrollY = window.scrollY;
  renderPractice(query.get('question'));
  window.scrollTo(0, scrollY);
});

window.addEventListener('hashchange', () => {
  if (location.hash === '#main') return;
  activePrereqId = null;
  document.getElementById('sidebar').classList.remove('open');
  document.querySelector('[data-action="menu"]').setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'instant' });
  render();
});

shell();
render();
