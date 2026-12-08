/* 《最优化基础》交互式层次决策树思维导图引擎 */
/* global OPT_MINDMAP_DATA, MathRender */
(function () {
  'use strict';

  const DATA = window.OPT_MINDMAP_DATA;
  if (!DATA || !DATA.root) return;

  const nodeMap = new Map();
  const parentMap = new Map();
  const childrenMap = new Map();

  // 构建全树索引
  function indexTree(node, parentId) {
    nodeMap.set(node.id, node);
    parentMap.set(node.id, parentId || null);
    const kids = Array.isArray(node.children) ? node.children : [];
    childrenMap.set(node.id, kids.map(k => k.id));
    for (const child of kids) {
      indexTree(child, node.id);
    }
  }
  indexTree(DATA.root, null);

  function getPathIds(id) {
    const chain = [];
    let cur = id;
    while (cur) {
      chain.unshift(cur);
      cur = parentMap.get(cur);
    }
    return chain;
  }

  function countDescendants(node) {
    const kids = node.children || [];
    if (!kids.length) return 0;
    let total = 0;
    for (const k of kids) {
      total += k.children && k.children.length ? countDescendants(k) : 1;
    }
    return total;
  }

  // 应用状态
  const state = {
    density: 'standard',     // 'compact' | 'standard' | 'full'
    branchFilter: 'all',     // 'all' | 'uncon' | 'con'
    selectedId: 'root',
    collapsed: new Set(),
    zoom: 0.92,
    drawerOpen: true,
    searchQuery: '',
    searchHits: [],
    searchCursor: -1
  };

  // DOM 缓存
  const els = {
    viewport: document.getElementById('mm-viewport'),
    zoomWrap: document.getElementById('mm-zoom-wrap'),
    stage: document.getElementById('mm-stage'),
    svg: document.getElementById('mm-svg'),
    treeRoot: document.getElementById('mm-tree-root'),
    workspace: document.getElementById('mm-workspace'),
    drawer: document.getElementById('mm-drawer'),
    drawerFab: document.getElementById('mm-drawer-fab'),
    zoomLabel: document.getElementById('mm-zoom-label'),
    searchInput: document.getElementById('mm-search-input'),
    searchCount: document.getElementById('mm-search-count'),
    modalBackdrop: document.getElementById('mm-modal-backdrop'),
    modalTitle: document.getElementById('mm-modal-title'),
    modalBody: document.getElementById('mm-modal-body')
  };

  function esc(str) {
    return MathRender.escapeHtml(str);
  }

  // 根据分支筛选决定根节点要渲染哪些子树
  function getVisibleChildren(node) {
    const kids = node.children || [];
    if (node.id === 'root' && state.branchFilter !== 'all') {
      return kids.filter(k => k.id === state.branchFilter);
    }
    return kids;
  }

  // 渲染单个节点卡片与子节点递归分支
  function renderBranch(node) {
    const visibleKids = getVisibleChildren(node);
    const hasKids = visibleKids.length > 0;
    const isCollapsed = hasKids && state.collapsed.has(node.id);
    const isLeaf = !hasKids;
    const themeClass = node.theme === 'root' ? 'theme-root' : (node.theme === 'con' ? 'theme-con' : 'theme-uncon');
    const prioClass = node.priority === 'core' ? 'prio-core' : (node.priority === 'high' ? 'prio-high' : '');

    const edgeHtml = node.edgeLabel
      ? `<div class="mm-edge-pill">↳ ${esc(node.edgeLabel)}</div>`
      : '';

    const questionHtml = node.question
      ? `<div class="mm-question">? ${esc(node.question)}</div>`
      : '';

    const coreFormulaHtml = node.coreFormula
      ? `<div class="mm-formula-box">${MathRender.renderTex(node.coreFormula)}</div>`
      : '';

    const diffHtml = node.diffShort
      ? `<div class="mm-diff-line">${MathRender.renderInlineText(node.diffShort)}</div>`
      : '';

    // 深度全展开模式的附加细节
    const stepsHtml = (node.steps && node.steps.length)
      ? `<ol>${node.steps.map(s => `<li>${MathRender.renderInlineText(s)}</li>`).join('')}</ol>`
      : '';
    const trigHtml = (node.triggers && node.triggers.length)
      ? `<div><strong>题干信号：</strong>${node.triggers.map(t => `<span class="mm-tag">${esc(t)}</span>`).join(' ')}</div>`
      : '';
    const pitfallHtml = node.pitfall
      ? `<div class="mm-pitfall-mini"><strong>防坑红线：</strong>${MathRender.renderInlineText(node.pitfall)}</div>`
      : '';

    const fullExtraHtml = `
      <div class="mm-full-extra">
        ${stepsHtml}
        ${trigHtml}
        ${pitfallHtml}
      </div>`;

    const compareBtnHtml = node.compareGroupId
      ? `<button type="button" class="mm-mini-btn" data-compare-group="${esc(node.compareGroupId)}">对比本组异同</button>`
      : '<span></span>';

    const toggleBtnHtml = hasKids
      ? `<button type="button" class="mm-toggle-btn ${isCollapsed ? 'is-collapsed' : ''}" data-toggle-node="${esc(node.id)}" title="${isCollapsed ? '展开分支' : '折叠此分支'}" aria-label="${isCollapsed ? '展开分支' : '折叠分支'}">${isCollapsed ? '+' + countDescendants(node) : '−'}</button>`
      : '';

    const cardHtml = `
      <div class="mm-node-slot">
        <article class="mm-card ${themeClass} ${isLeaf ? 'is-leaf' : ''}" data-node-id="${esc(node.id)}" tabindex="0">
          ${edgeHtml}
          <div class="mm-card-head">
            <h3 class="mm-card-title">${esc(node.title)}</h3>
            <span class="mm-badge ${prioClass}">${esc(node.badge)}</span>
          </div>
          ${questionHtml}
          <div class="mm-why">${MathRender.renderInlineText(node.why)}</div>
          ${coreFormulaHtml}
          ${diffHtml}
          ${fullExtraHtml}
          <div class="mm-card-actions">
            ${compareBtnHtml}
            <span class="tiny muted">${isLeaf ? '点击看完整步骤 →' : '点击看解析'}</span>
          </div>
        </article>
        ${toggleBtnHtml}
      </div>`;

    let childrenHtml = '';
    if (hasKids && !isCollapsed) {
      childrenHtml = `<div class="mm-children">${visibleKids.map(renderBranch).join('')}</div>`;
    }

    return `<div class="mm-branch" data-branch-id="${esc(node.id)}">${cardHtml}${childrenHtml}</div>`;
  }

  // 渲染整棵树并同步高亮与 SVG 连线
  function renderTree() {
    els.stage.dataset.density = state.density;
    els.treeRoot.innerHTML = renderBranch(DATA.root);
    applyHighlight();
    scheduleDrawLinks();
  }

  // 根据当前选中节点与搜索命中更新卡片高亮状态
  function applyHighlight() {
    const pathSet = new Set(state.selectedId ? getPathIds(state.selectedId) : []);
    const hitSet = new Set(state.searchHits);

    els.stage.classList.toggle('has-selection', Boolean(state.selectedId));
    els.treeRoot.querySelectorAll('.mm-card').forEach(card => {
      const id = card.dataset.nodeId;
      card.classList.toggle('is-selected', id === state.selectedId);
      card.classList.toggle('is-on-path', pathSet.has(id));
      card.classList.toggle('is-search-hit', hitSet.has(id));
    });
  }

  // 测量并绘制所有父子之间的三次贝塞尔曲线连线
  let rafToken = 0;
  function scheduleDrawLinks() {
    if (rafToken) cancelAnimationFrame(rafToken);
    rafToken = requestAnimationFrame(() => {
      rafToken = 0;
      drawLinks();
    });
  }

  function syncZoomBox() {
    const zoom = state.zoom || 1;
    const width = els.stage.offsetWidth;
    const height = els.stage.offsetHeight;
    els.zoomWrap.style.width = `${Math.ceil(width * zoom)}px`;
    els.zoomWrap.style.height = `${Math.ceil(height * zoom)}px`;
  }

  function drawLinks() {
    const stageRect = els.stage.getBoundingClientRect();
    const zoom = state.zoom || 1;
    const width = els.stage.offsetWidth;
    const height = els.stage.offsetHeight;

    syncZoomBox();
    els.svg.setAttribute('width', String(width));
    els.svg.setAttribute('height', String(height));
    els.svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const pathSet = new Set(state.selectedId ? getPathIds(state.selectedId) : []);
    const paths = [];

    function walkVisible(node) {
      if (state.collapsed.has(node.id)) return;
      const kids = getVisibleChildren(node);
      if (!kids.length) return;

      const parentCard = els.treeRoot.querySelector(`.mm-card[data-node-id="${CSS.escape(node.id)}"]`);
      if (!parentCard) return;
      const toggleBtn = parentCard.parentElement.querySelector(`.mm-toggle-btn[data-toggle-node="${CSS.escape(node.id)}"]`);
      const pRect = (toggleBtn || parentCard).getBoundingClientRect();
      const x1 = (pRect.right - stageRect.left) / zoom;
      const y1 = (pRect.top + pRect.height / 2 - stageRect.top) / zoom;

      for (const child of kids) {
        const childCard = els.treeRoot.querySelector(`.mm-card[data-node-id="${CSS.escape(child.id)}"]`);
        if (!childCard) continue;
        const cRect = childCard.getBoundingClientRect();
        const x2 = (cRect.left - stageRect.left) / zoom;
        const y2 = (cRect.top + cRect.height / 2 - stageRect.top) / zoom;

        const dx = Math.max(24, (x2 - x1) * 0.52);
        const onPath = state.selectedId && pathSet.has(node.id) && pathSet.has(child.id);
        const theme = child.theme || 'uncon';

        paths.push(
          `<path class="mm-link${onPath ? ' is-on-path' : ''}" data-theme="${theme}" d="M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}"/>` +
          `<circle class="mm-link-dot${onPath ? ' is-on-path' : ''}" data-theme="${theme}" cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="${onPath ? '4.2' : '3.2'}"/>`
        );
        walkVisible(child);
      }
    }

    walkVisible(DATA.root);
    els.svg.innerHTML = paths.join('');
  }

  // 渲染右侧详卡面板
  function renderDrawer(nodeId) {
    const id = nodeId || 'root';
    const node = nodeMap.get(id) || DATA.root;
    const pathIds = getPathIds(node.id);

    const crumbsHtml = pathIds.map((pid, idx) => {
      const pNode = nodeMap.get(pid);
      const isCur = pid === node.id;
      return (idx > 0 ? '<span>→</span>' : '') +
        `<button type="button" class="mm-crumb ${isCur ? 'current' : ''}" data-select-node="${esc(pid)}">${esc(pNode.title)}</button>`;
    }).join('');

    const formulasHtml = (node.formulas && node.formulas.length)
      ? MathRender.renderFormulaBlocks(node.formulas)
      : (node.coreFormula ? MathRender.renderFormulaBlocks([{ label: '核心公式', tex: node.coreFormula }]) : '');

    const diffsHtml = (node.diffFromSibling && node.diffFromSibling.length)
      ? `<ul class="mm-diff-list">${node.diffFromSibling.map(d => `<li>${MathRender.renderInlineText(d)}</li>`).join('')}</ul>`
      : '';

    const stepsHtml = (node.steps && node.steps.length)
      ? `<ol class="mm-steps-list">${node.steps.map(s => `<li>${MathRender.renderInlineText(s)}</li>`).join('')}</ol>`
      : '';

    const triggersHtml = (node.triggers && node.triggers.length)
      ? `<div class="mm-tags">${node.triggers.map(t => `<span class="mm-tag">${esc(t)}</span>`).join('')}</div>`
      : '';

    const prioClass = node.priority === 'core' ? 'prio-core' : (node.priority === 'high' ? 'prio-high' : '');

    els.drawer.innerHTML = `
      <div class="mm-drawer-head">
        <div>
          <span class="mm-badge ${prioClass}">${esc(node.badge)}</span>
          <h2>${esc(node.title)}</h2>
        </div>
        <button type="button" class="mm-btn" id="mm-close-drawer" title="收起右侧详卡">收起</button>
      </div>

      <div class="mm-sec">
        <h3>当前决策路径（从根到本方法）</h3>
        <div class="mm-breadcrumb">${crumbsHtml}</div>
      </div>

      ${node.question ? `<div class="mm-question" style="margin:0;padding:8px 11px;font-size:13.5px;">判断节点提问：${esc(node.question)}</div>` : ''}

      <div class="mm-sec">
        <h3>为什么要这么用？</h3>
        <p>${MathRender.renderInlineText(node.why)}</p>
      </div>

      ${formulasHtml ? `<div class="mm-sec"><h3>会用到的关键公式</h3>${formulasHtml}</div>` : ''}

      <div class="mm-sec">
        <h3>与隔壁方法的异同点 ${node.compareGroupId ? `<button type="button" class="mm-mini-btn" data-compare-group="${esc(node.compareGroupId)}">打开同组横评表</button>` : ''}</h3>
        ${node.sameWithSibling ? `<p style="margin-bottom:6px"><strong>共同点：</strong>${MathRender.renderInlineText(node.sameWithSibling)}</p>` : ''}
        ${diffsHtml}
      </div>

      ${stepsHtml ? `<div class="mm-sec"><h3>考场顺着走解题步骤</h3>${stepsHtml}</div>` : ''}

      ${triggersHtml ? `<div class="mm-sec"><h3>考场题干触发关键词</h3>${triggersHtml}</div>` : ''}

      ${node.pitfall ? `<div class="mm-pitfall-box"><strong>易错与符号红线：</strong>${MathRender.renderInlineText(node.pitfall)}</div>` : ''}

      <div class="mm-drawer-footer">
        ${node.chapterHref ? `<a class="primary" href="${esc(node.chapterHref)}">直达对应讲义与大题 →</a>` : ''}
        ${node.compareGroupId ? `<button type="button" class="mm-btn info-btn" data-compare-group="${esc(node.compareGroupId)}">查看本组异同对比表</button>` : ''}
      </div>
    `;
  }

  function setDrawerOpen(open) {
    state.drawerOpen = open;
    els.workspace.classList.toggle('drawer-collapsed', !open);
    els.drawerFab.hidden = open;
    scheduleDrawLinks();
  }

  function selectNode(id, centerInView) {
    if (!nodeMap.has(id)) return;
    // 确保所有祖先展开
    const ancestors = getPathIds(id).slice(0, -1);
    let expandedChanged = false;
    for (const anc of ancestors) {
      if (state.collapsed.has(anc)) {
        state.collapsed.delete(anc);
        expandedChanged = true;
      }
    }
    state.selectedId = id;
    if (id === 'uncon' || id === 'con') {
      // 保留当前 branchFilter 或如被过滤掉了则切回 all
      if (state.branchFilter !== 'all' && state.branchFilter !== id) {
        state.branchFilter = 'all';
        syncToolbarActive();
        expandedChanged = true;
      }
    } else if (state.branchFilter !== 'all') {
      const path = getPathIds(id);
      if (!path.includes(state.branchFilter)) {
        state.branchFilter = 'all';
        syncToolbarActive();
        expandedChanged = true;
      }
    }

    if (expandedChanged) renderTree();
    else {
      applyHighlight();
      scheduleDrawLinks();
    }

    renderDrawer(id);
    if (!state.drawerOpen) setDrawerOpen(true);

    if (centerInView) {
      requestAnimationFrame(() => scrollCardIntoView(id));
    }
  }

  function scrollCardIntoView(id) {
    const card = els.treeRoot.querySelector(`.mm-card[data-node-id="${CSS.escape(id)}"]`);
    if (!card) return;
    const vp = els.viewport;
    const vpRect = vp.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const targetLeft = vp.scrollLeft + (cardRect.left - vpRect.left) - vpRect.width / 2 + cardRect.width / 2;
    const targetTop = vp.scrollTop + (cardRect.top - vpRect.top) - vpRect.height / 2 + cardRect.height / 2;
    vp.scrollTo({
      left: Math.max(0, targetLeft),
      top: Math.max(0, targetTop),
      behavior: 'smooth'
    });
  }

  function setZoom(nextZoom) {
    const clamped = Math.max(0.5, Math.min(1.4, Math.round(nextZoom * 100) / 100));
    state.zoom = clamped;
    els.stage.style.transform = `scale(${clamped})`;
    els.zoomLabel.textContent = `${Math.round(clamped * 100)}%`;
    syncZoomBox();
    scheduleDrawLinks();
  }

  function syncToolbarActive() {
    document.querySelectorAll('[data-density]').forEach(b => {
      b.classList.toggle('active', b.dataset.density === state.density);
    });
    document.querySelectorAll('[data-branch]').forEach(b => {
      b.classList.toggle('active', b.dataset.branch === state.branchFilter);
    });
  }

  // 打开同组异同对比弹窗或跨章符号红线弹窗
  function openCompareModal(groupId) {
    const groups = groupId ? { [groupId]: DATA.compareGroups[groupId] } : DATA.compareGroups;
    const blocks = Object.entries(groups).map(([, g]) => {
      if (!g) return '';
      const ths = g.headers.map(h => `<th>${esc(h)}</th>`).join('');
      const trs = g.rows.map(row =>
        `<tr>${row.map((cell, i) => `<td>${i === 0 ? `<strong>${esc(cell)}</strong>` : MathRender.renderInlineText(cell).replace(/\n/g, '<br>')}</td>`).join('')}</tr>`
      ).join('');
      return `
        <section class="mm-cmp-block">
          <h3>${esc(g.title)}</h3>
          <p class="mm-cmp-sub">${esc(g.subtitle)}</p>
          <div class="table-wrap"><table class="mm-cmp-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>
        </section>`;
    }).join('');

    els.modalTitle.textContent = groupId && DATA.compareGroups[groupId]
      ? DATA.compareGroups[groupId].title
      : '全 12 讲 7 大易混方法组异同对比总表';
    els.modalBody.innerHTML = blocks;
    els.modalBackdrop.hidden = false;
  }

  function openSymbolModal() {
    els.modalTitle.textContent = '跨章符号撞车红线（考场第一防丢分警告）';
    els.modalBody.innerHTML = DATA.symbolAlerts.map(item => `
      <div class="mm-sym-card">
        <div class="mm-sym-badge">${esc(item.symbol)}</div>
        <div>
          <h3 style="margin:0 0 5px;font-size:16px;color:var(--red);">${esc(item.title)}</h3>
          <p style="margin:0;font-size:14.2px;line-height:1.65;">${MathRender.renderInlineText(item.detail)}</p>
        </div>
      </div>`).join('');
    els.modalBackdrop.hidden = false;
  }

  function closeModal() {
    els.modalBackdrop.hidden = true;
  }

  // 搜索匹配
  function runSearch(query) {
    state.searchQuery = query.trim().toLowerCase();
    state.searchHits = [];
    state.searchCursor = -1;

    if (!state.searchQuery) {
      els.searchCount.textContent = '';
      applyHighlight();
      return;
    }

    for (const [id, node] of nodeMap.entries()) {
      const bag = [
        node.title,
        node.edgeLabel || '',
        node.badge || '',
        node.why || '',
        node.diffShort || '',
        node.coreFormula || '',
        (node.triggers || []).join(' '),
        (node.steps || []).join(' '),
        node.pitfall || ''
      ].join(' ').toLowerCase();

      if (bag.includes(state.searchQuery)) {
        state.searchHits.push(id);
      }
    }

    if (state.searchHits.length > 0) {
      state.searchCursor = 0;
      const targetId = state.searchHits[0];
      els.searchCount.textContent = `1/${state.searchHits.length}`;
      selectNode(targetId, true);
    } else {
      els.searchCount.textContent = '0 命中';
      applyHighlight();
    }
  }

  function jumpNextHit() {
    if (!state.searchHits.length) return;
    state.searchCursor = (state.searchCursor + 1) % state.searchHits.length;
    els.searchCount.textContent = `${state.searchCursor + 1}/${state.searchHits.length}`;
    selectNode(state.searchHits[state.searchCursor], true);
  }

  // 鼠标拖拽画布平移（避开卡片和按钮）
  let panState = null;
  els.viewport.addEventListener('mousedown', e => {
    if (e.button !== 0) return;
    if (e.target.closest('.mm-card, button, a, input')) return;
    panState = {
      startX: e.clientX,
      startY: e.clientY,
      scrollLeft: els.viewport.scrollLeft,
      scrollTop: els.viewport.scrollTop,
      moved: false
    };
    els.viewport.classList.add('is-panning');
  });

  window.addEventListener('mousemove', e => {
    if (!panState) return;
    const dx = e.clientX - panState.startX;
    const dy = e.clientY - panState.startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) panState.moved = true;
    els.viewport.scrollLeft = panState.scrollLeft - dx;
    els.viewport.scrollTop = panState.scrollTop - dy;
  });

  window.addEventListener('mouseup', () => {
    if (!panState) return;
    els.viewport.classList.remove('is-panning');
    panState = null;
  });

  // Ctrl + 滚轮缩放画布
  els.viewport.addEventListener('wheel', e => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    setZoom(state.zoom + (e.deltaY < 0 ? 0.08 : -0.08));
  }, { passive: false });

  // 集中事件委托
  document.addEventListener('click', e => {
    // 1. 折叠/展开子节点按钮
    const toggleBtn = e.target.closest('[data-toggle-node]');
    if (toggleBtn) {
      e.stopPropagation();
      const id = toggleBtn.dataset.toggleNode;
      if (state.collapsed.has(id)) state.collapsed.delete(id);
      else state.collapsed.add(id);
      renderTree();
      return;
    }

    // 2. 打开同组异同对比弹窗
    const cmpBtn = e.target.closest('[data-compare-group]');
    if (cmpBtn) {
      e.stopPropagation();
      openCompareModal(cmpBtn.dataset.compareGroup || '');
      return;
    }

    // 3. 点击树上卡片或面包屑节点
    const selectTrigger = e.target.closest('[data-select-node], .mm-card');
    if (selectTrigger) {
      const id = selectTrigger.dataset.selectNode || selectTrigger.dataset.nodeId;
      if (id) selectNode(id, Boolean(selectTrigger.dataset.selectNode));
      return;
    }

    // 4. 视图密度切换
    const densBtn = e.target.closest('[data-density]');
    if (densBtn) {
      state.density = densBtn.dataset.density;
      syncToolbarActive();
      renderTree();
      return;
    }

    // 5. 分支聚焦切换
    const brBtn = e.target.closest('[data-branch]');
    if (brBtn) {
      state.branchFilter = brBtn.dataset.branch;
      if (state.branchFilter === 'uncon') state.selectedId = 'uncon';
      else if (state.branchFilter === 'con') state.selectedId = 'con';
      else state.selectedId = 'root';
      syncToolbarActive();
      renderTree();
      renderDrawer(state.selectedId);
      requestAnimationFrame(() => scrollCardIntoView(state.selectedId));
      return;
    }

    // 6. 工具按钮分发
    if (e.target.id === 'mm-expand-all') {
      state.collapsed.clear();
      renderTree();
      return;
    }
    if (e.target.id === 'mm-collapse-l2') {
      state.collapsed.clear();
      for (const id of ['u-ls', 'u-nls', 'c-theory', 'c-pen', 'c-feas', 'c-qpsqp']) {
        state.collapsed.add(id);
      }
      renderTree();
      return;
    }
    if (e.target.id === 'mm-zoom-in') {
      setZoom(state.zoom + 0.1);
      return;
    }
    if (e.target.id === 'mm-zoom-out') {
      setZoom(state.zoom - 0.1);
      return;
    }
    if (e.target.id === 'mm-zoom-reset') {
      setZoom(0.92);
      scrollCardIntoView('root');
      return;
    }
    if (e.target.id === 'mm-open-all-cmp') {
      openCompareModal('');
      return;
    }
    if (e.target.id === 'mm-open-symbols') {
      openSymbolModal();
      return;
    }
    if (e.target.id === 'mm-print-btn') {
      window.print();
      return;
    }
    if (e.target.id === 'mm-close-drawer') {
      setDrawerOpen(false);
      return;
    }
    if (e.target.id === 'mm-drawer-fab') {
      setDrawerOpen(true);
      return;
    }
    if (e.target.id === 'mm-modal-close' || e.target === els.modalBackdrop) {
      closeModal();
      return;
    }
    // 点击空白图纸处取消高亮
    if (e.target === els.viewport || e.target === els.stage) {
      state.selectedId = null;
      applyHighlight();
      scheduleDrawLinks();
    }
  });

  els.searchInput.addEventListener('input', e => runSearch(e.target.value));
  els.searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      jumpNextHit();
    }
  });

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !els.modalBackdrop.hidden) closeModal();
  });

  window.addEventListener('resize', scheduleDrawLinks);
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(scheduleDrawLinks);
    ro.observe(els.treeRoot);
  }

  // 初始化渲染：默认展示全树标准密度，并定位到根节点左侧舒适视角
  syncToolbarActive();
  setZoom(0.9);
  renderTree();
  renderDrawer('root');
  requestAnimationFrame(() => {
    els.viewport.scrollTo({ left: 0, top: Math.max(0, (els.stage.scrollHeight * state.zoom - els.viewport.clientHeight) / 2 - 40) });
  });
})();
