/* 14 个纯本地 Canvas/SVG 交互图解引擎 */
(function (global) {
  'use strict';

  let currentRedraw = null;
  let resizeTimer = null;
  global.addEventListener('resize', () => {
    if (!currentRedraw) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (typeof currentRedraw === 'function') currentRedraw();
    }, 120);
  });

  function setupCanvas(canvas, heightCss) {
    const width = Math.max(canvas.clientWidth || 0, 320);
    const height = heightCss || 240;
    const dpr = global.devicePixelRatio || 1;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.height = height + 'px';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    return { ctx, width, height };
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, lineWidth) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 2) return;
    const head = Math.min(10, Math.max(6, len * 0.25));
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lineWidth || 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - Math.PI / 6), y2 - head * Math.sin(ang - Math.PI / 6));
    ctx.lineTo(x2 - head * Math.cos(ang + Math.PI / 6), y2 - head * Math.sin(ang + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function html(kind) {
    switch (kind) {
      case 'poissonTimeline':
        return `<section class="widget">
          <h3>图解：泊松到达时间轴与 Wₙ 等价关系</h3>
          <p class="small muted">拖动速率 λ 与观察时刻 t，直观验证事件 <strong>{W₃ &gt; t} ⇔ {N(t) ≤ 2}</strong>（第 3 次还没到，说明到 t 为止最多来了 2 次）。</p>
          <div class="widget-controls">
            <label>到达率 λ = <output id="vis-pt-lam-val">1.2</output> 次/分钟 <input id="vis-pt-lam" type="range" min="0.4" max="3.0" step="0.1" value="1.2"></label>
            <label>观察时刻 t = <output id="vis-pt-t-val">2.5</output> 分钟 <input id="vis-pt-t" type="range" min="0.5" max="5.0" step="0.1" value="2.5"></label>
            <button type="button" id="vis-pt-sim">重新模拟一次到达序列</button>
          </div>
          <canvas id="vis-pt-canvas"></canvas>
          <output id="vis-pt-out" class="widget-out" aria-live="polite"></output>
        </section>`;

      case 'nonhomArea':
        return `<section class="widget">
          <h3>图解：非齐次泊松强度曲线 λ(u) 下的积分面积</h3>
          <p class="small muted">强度随时间线性分段变化（对应课本 3.9 题风格）。移动起止时刻 [a, b]，阴影面积即为平均到达数 Λ(a,b)。</p>
          <div class="widget-controls">
            <label>起点 a = <output id="vis-na-a-val">0.5</output> h <input id="vis-na-a" type="range" min="0" max="4.5" step="0.25" value="0.5"></label>
            <label>终点 b = <output id="vis-na-b-val">1.5</output> h <input id="vis-na-b" type="range" min="0.5" max="5" step="0.25" value="1.5"></label>
          </div>
          <canvas id="vis-na-canvas"></canvas>
          <output id="vis-na-out" class="widget-out" aria-live="polite"></output>
        </section>`;

      case 'markovGraph':
        return `<section class="widget">
          <h3>图解：两状态马尔可夫链状态转移与收敛到平稳分布 π</h3>
          <p class="small muted">调节转移概率 p₁₂（晴转雨）和 p₂₁（雨转晴），拖动步数 n 观察初始分布 p(0)=(1,0) 如何一步步逼近稳态 π。</p>
          <div class="widget-controls">
            <label>p₁₂（晴→雨）= <output id="vis-mk-p12-val">0.20</output> <input id="vis-mk-p12" type="range" min="0.05" max="0.90" step="0.05" value="0.20"></label>
            <label>p₂₁（雨→晴）= <output id="vis-mk-p21-val">0.30</output> <input id="vis-mk-p21" type="range" min="0.05" max="0.90" step="0.05" value="0.30"></label>
            <label>步数 n = <output id="vis-mk-n-val">1</output> 步 <input id="vis-mk-n" type="range" min="0" max="15" step="1" value="1"></label>
          </div>
          <div id="vis-mk-svg" class="visual-svg"></div>
          <output id="vis-mk-out" class="widget-out" aria-live="polite"></output>
        </section>`;

      case 'ctmcRates':
        return `<section class="widget">
          <h3>图解：连续时间转移速率与生成矩阵 Q 一行</h3>
          <p class="small muted">调节从状态 1 跳向状态 2、3 的瞬时速率 q₁₂、q₁₃，观察对角元 q₁₁=−(q₁₂+q₁₃) 如何保证行和为 0。</p>
          <div class="widget-controls">
            <label>出路速率 q₁₂ = <output id="vis-ct-a-val">2</output> /小时 <input id="vis-ct-a" type="range" min="1" max="10" step="1" value="2"></label>
            <label>出路速率 q₁₃ = <output id="vis-ct-b-val">3</output> /小时 <input id="vis-ct-b" type="range" min="1" max="10" step="1" value="3"></label>
          </div>
          <div id="vis-ct-svg" class="visual-svg"></div>
          <output id="vis-ct-out" class="widget-out" aria-live="polite"></output>
        </section>`;

      case 'mm1Queue':
        return `<section class="widget">
          <h3>图解：M/M/1 与有限容量 M/M/1/3 稳态分布对比</h3>
          <p class="small muted">切换容量模式并调节到达率 λ、服务率 μ，体验 ρ=λ/μ ≥ 1 时无限队列爆炸而有限队列依然有稳态的区别。</p>
          <div class="widget-controls">
            <label>模型类型：
              <select id="vis-mq-mode">
                <option value="inf">无限容量 M/M/1（需 λ &lt; μ）</option>
                <option value="cap3">有限容量 M/M/1/3（最多 3 人，λ≥μ 也有稳态）</option>
              </select>
            </label>
            <label>到达率 λ = <output id="vis-mq-lam-val">4</output> 人/h <input id="vis-mq-lam" type="range" min="1" max="9" step="0.5" value="4"></label>
            <label>服务率 μ = <output id="vis-mq-mu-val">6</output> 人/h <input id="vis-mq-mu" type="range" min="2" max="10" step="0.5" value="6"></label>
          </div>
          <canvas id="vis-mq-canvas"></canvas>
          <output id="vis-mq-out" class="widget-out" aria-live="polite"></output>
        </section>`;

      case 'convexSecant':
        return `<section class="widget">
          <h3>图解：凸函数的“割线在图像上方”几何直观</h3>
          <p class="small muted">切换凸函数与非凸函数，移动两端点 a、b 与比例 t，比较连线直尺高度与实际函数曲线高度。</p>
          <div class="widget-controls">
            <label>函数选择：
              <select id="vis-cv-fn">
                <option value="convex">凸函数 f(x) = x²（任意割线全在上方）</option>
                <option value="nonconvex">非凸函数 f(x) = 0.25x² + 1.2sin(2x)（有局部凹凸）</option>
              </select>
            </label>
            <label>左端点 a = <output id="vis-cv-a-val">-1.5</output> <input id="vis-cv-a" type="range" min="-2.5" max="0.5" step="0.1" value="-1.5"></label>
            <label>右端点 b = <output id="vis-cv-b-val">2.0</output> <input id="vis-cv-b" type="range" min="0.5" max="2.5" step="0.1" value="2.0"></label>
            <label>中间比例 t = <output id="vis-cv-t-val">0.50</output> <input id="vis-cv-t" type="range" min="0.05" max="0.95" step="0.05" value="0.50"></label>
          </div>
          <canvas id="vis-cv-canvas"></canvas>
          <output id="vis-cv-out" class="widget-out" aria-live="polite"></output>
        </section>`;

      case 'gradContour':
        return `<section class="widget">
          <h3>图解：2D 椭圆等高线上的梯度垂直性与“锯齿”现象</h3>
          <p class="small muted">目标 f(x,y)=½(x²+κy²)。拉大条件数 κ（把椭圆压扁），直观感受为什么负梯度总垂直于当前等高线，导致最速下降法走“之字”弯路。</p>
          <div class="widget-controls">
            <label>拉伸条件数 κ = <output id="vis-gc-k-val">6</output> <input id="vis-gc-k" type="range" min="1" max="10" step="0.5" value="6"></label>
            <label>展示精确线搜索步数 = <output id="vis-gc-s-val">6</output> <input id="vis-gc-s" type="range" min="1" max="12" step="1" value="6"></label>
          </div>
          <canvas id="vis-gc-canvas"></canvas>
          <output id="vis-gc-out" class="widget-out" aria-live="polite"></output>
        </section>`;

      case 'stepLengthArmijo':
      case 'stepLength':
        return `<section class="widget">
          <h3>图解：步长 α 与 Armijo 充分下降及格线</h3>
          <p class="small muted">在抛物线 f(x)=(x−2)² 上从起点 x₀=0 沿下降方向 d=4 出发。橙点必须落在红色虚线（Armijo 门槛）下方才算合格步长。</p>
          <div class="widget-controls">
            <label>试探步长 α = <output id="vis-sa-a-val">1.00</output> <input id="vis-sa-a" type="range" min="0.05" max="1.25" step="0.05" value="1.00"></label>
            <button type="button" id="vis-sa-halve">步长减半回溯 (α ÷ 2)</button>
            <button type="button" id="vis-sa-reset">重置 α = 1</button>
          </div>
          <canvas id="vis-sa-canvas"></canvas>
          <output id="vis-sa-out" class="widget-out" aria-live="polite"></output>
        </section>`;

      case 'goldenSection':
        return `<section class="widget">
          <h3>图解：黄金分割 0.382 / 0.618 单峰区间逐轮缩减</h3>
          <p class="small muted">在单峰函数 f(x)=(x−3.2)²+1 上点击“推进一轮”，看高点外侧区间如何被划掉、旧试探点如何被下一轮直接复用。</p>
          <div class="widget-controls">
            <button type="button" id="vis-gs-next" class="primary">推进一轮收缩</button>
            <button type="button" id="vis-gs-reset">重置为 [0, 10]</button>
          </div>
          <canvas id="vis-gs-canvas"></canvas>
          <output id="vis-gs-out" class="widget-out" aria-live="polite"></output>
        </section>`;

      case 'newtonCompare':
        return `<section class="widget">
          <h3>图解：同一起点三法对决（最速下降 vs 共轭梯度 vs 牛顿法）</h3>
          <p class="small muted">在扁椭圆二次函数 f(x,y)=½(x²+κy²) 上从 (4, 1.5) 出发：牛顿法 1 步直达中心，共轭梯度 2 步精准到位，最速下降反复走直角锯齿。</p>
          <div class="widget-controls">
            <label>椭圆扁度 κ = <output id="vis-nc-k-val">6</output> <input id="vis-nc-k" type="range" min="2" max="12" step="1" value="6"></label>
            <label class="inline-chk"><input type="checkbox" id="vis-nc-sd" checked> 最速下降（灰橙锯齿）</label>
            <label class="inline-chk"><input type="checkbox" id="vis-nc-cg" checked> 共轭梯度（墨绿 2 步）</label>
            <label class="inline-chk"><input type="checkbox" id="vis-nc-nw" checked> 牛顿法（蓝紫 1 步直达）</label>
          </div>
          <canvas id="vis-nc-canvas"></canvas>
          <output id="vis-nc-out" class="widget-out" aria-live="polite"></output>
        </section>`;

      case 'trustRegion':
        return `<section class="widget">
          <h3>图解：信赖域半径 Δ、约束最优步 d* 与柯西点 dᶜ</h3>
          <p class="small muted">局部二次模型谷底在黑点处。拖动半径 Δ 观察：当模型谷底超出绿色圆圈时，d* 卡在圆圈边界，而柯西点 dᶜ 停在负梯度射线与圆圈/抛物线极小点处。</p>
          <div class="widget-controls">
            <label>信赖域半径 Δ = <output id="vis-tr-d-val">1.6</output> <input id="vis-tr-d" type="range" min="0.5" max="4.0" step="0.1" value="1.6"></label>
          </div>
          <canvas id="vis-tr-canvas"></canvas>
          <output id="vis-tr-out" class="widget-out" aria-live="polite"></output>
        </section>`;

      case 'kktGeometry':
        return `<section class="widget">
          <h3>图解：KKT 几何直观（等高线圆与约束边界的推力平衡）</h3>
          <p class="small muted">求到目标点 (a,b) 距离最近，且受限于绿色可行域 x+y ≤ 2（即 g=2−x−y ≥ 0）。试把目标圆心拖进或拖出可行域，观察 λ=0（内部）与 λ&gt;0（边界相切且 ∇f ∥ ∇g）切换。</p>
          <div class="widget-controls">
            <label>目标中心 a = <output id="vis-kk-a-val">2.0</output> <input id="vis-kk-a" type="range" min="-0.5" max="3.0" step="0.1" value="2.0"></label>
            <label>目标中心 b = <output id="vis-kk-b-val">1.6</output> <input id="vis-kk-b" type="range" min="-0.5" max="3.0" step="0.1" value="1.6"></label>
          </div>
          <canvas id="vis-kk-canvas"></canvas>
          <output id="vis-kk-out" class="widget-out" aria-live="polite"></output>
        </section>`;

      case 'penaltyTrack':
        return `<section class="widget">
          <h3>图解：外罚函数（从外部拉回）vs 内点障碍（从内部贴近）</h3>
          <p class="small muted">切换罚函数类型并调节系数，观察最小点 x* 如何沿着实轴逐步逼近原问题真解。</p>
          <div class="widget-controls">
            <label>方法模式：
              <select id="vis-ptk-mode">
                <option value="ext">外罚函数 Pᵣ(x)=x²+r(x−1)²（调大 r，从 x&lt;1 外部拉向 1）</option>
                <option value="int">内点障碍 Bμ(x)=x−μln x（调小 μ，从 x&gt;0 内部逼向 0）</option>
              </select>
            </label>
            <label id="vis-ptk-slider-label">参数值 = <output id="vis-ptk-val">3</output> <input id="vis-ptk-p" type="range" min="1" max="20" step="1" value="3"></label>
          </div>
          <canvas id="vis-ptk-canvas"></canvas>
          <output id="vis-ptk-out" class="widget-out" aria-live="polite"></output>
        </section>`;

      case 'spectrum':
        return `<section class="widget">
          <h3>图解：衰减参数 a 与功率谱 S(ω)=2a/(a²+ω²) 形状关系</h3>
          <label for="spectrum-a">衰减参数 a = <output id="spectrum-value">1.0</output> <input id="spectrum-a" type="range" min="0.3" max="3" step="0.1" value="1"></label>
          <canvas id="spectrum-canvas"></canvas>
          <output id="spectrum-description" class="widget-out" aria-live="polite"></output>
        </section>`;

      default:
        return '';
    }
  }

  function init(kind) {
    currentRedraw = null;
    if (!kind) return;

    if (kind === 'poissonTimeline') {
      const lamIn = document.getElementById('vis-pt-lam');
      const tIn = document.getElementById('vis-pt-t');
      const simBtn = document.getElementById('vis-pt-sim');
      const canvas = document.getElementById('vis-pt-canvas');
      if (!canvas) return;
      let arrivals = [];
      const regen = () => {
        const lam = Number(lamIn.value);
        arrivals = [];
        let cur = 0;
        for (let i = 0; i < 20; i++) {
          cur += -Math.log(Math.max(1e-6, Math.random())) / lam;
          if (cur > 5.5) break;
          arrivals.push(cur);
        }
        if (arrivals.length < 3) {
          // 补齐至少演示点便于观察
          while (arrivals.length < 4) {
            cur += 0.6 / lam;
            arrivals.push(cur);
          }
        }
      };
      regen();
      const draw = () => {
        const lam = Number(lamIn.value);
        const t = Number(tIn.value);
        document.getElementById('vis-pt-lam-val').textContent = lam.toFixed(1);
        document.getElementById('vis-pt-t-val').textContent = t.toFixed(1);
        const { ctx, width, height } = setupCanvas(canvas, 210);
        const maxT = 5.2;
        const padL = 36, padR = 24;
        const px = v => padL + (v / maxT) * (width - padL - padR);
        const axisY = 122;

        // 区间 [0, t] 底色
        ctx.fillStyle = '#eaf0e8';
        ctx.fillRect(px(0), 42, px(t) - px(0), axisY - 42);

        // 时间轴
        ctx.strokeStyle = '#647169';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px(0), axisY);
        ctx.lineTo(px(maxT), axisY);
        ctx.stroke();

        ctx.fillStyle = '#45584d';
        ctx.font = '12px sans-serif';
        for (let k = 0; k <= 5; k++) {
          const x = px(k);
          ctx.beginPath(); ctx.moveTo(x, axisY - 4); ctx.lineTo(x, axisY + 4); ctx.stroke();
          ctx.fillText(k + 'm', x - 8, axisY + 20);
        }

        // 观察时刻 t 红线
        ctx.strokeStyle = '#8d3e35';
        ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(px(t), 28); ctx.lineTo(px(t), axisY + 28); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#8d3e35';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText('t = ' + t.toFixed(1), px(t) - 18, 22);

        // 到达点与间隔标注
        let countBeforeT = 0;
        let prevX = px(0);
        arrivals.forEach((a, idx) => {
          if (a <= maxT) {
            const x = px(a);
            if (a <= t) countBeforeT++;
            // 间隔括号线（前三个画清楚）
            if (idx < 3) {
              ctx.strokeStyle = idx === 2 ? '#af5d25' : '#58826b';
              ctx.lineWidth = 1.5;
              const barY = 74 + (idx % 2) * 18;
              ctx.beginPath(); ctx.moveTo(prevX, barY); ctx.lineTo(x, barY); ctx.stroke();
              ctx.fillStyle = idx === 2 ? '#af5d25' : '#285b46';
              ctx.font = '12px sans-serif';
              ctx.fillText('S' + (idx + 1), (prevX + x) / 2 - 7, barY - 4);
            }
            prevX = x;

            ctx.fillStyle = idx === 2 ? '#af5d25' : '#285b46';
            ctx.beginPath();
            ctx.arc(x, axisY, idx === 2 ? 7 : 5, 0, Math.PI * 2);
            ctx.fill();
            if (idx === 2) {
              ctx.fillStyle = '#af5d25';
              ctx.font = 'bold 12px sans-serif';
              ctx.fillText('W₃=' + a.toFixed(2), x - 20, axisY + 38);
            }
          }
        });

        const w3 = arrivals[2];
        const w3GtT = w3 > t;
        document.getElementById('vis-pt-out').innerHTML =
          `当前模拟：W₃ = <strong>${w3.toFixed(2)}</strong> 分钟，[0, ${t.toFixed(1)}] 内到达次数 N(t) = <strong>${countBeforeT}</strong>。` +
          ` 验证等价：W₃ &gt; t 为 <strong>${w3GtT ? '真' : '假'}</strong>，N(t) ≤ 2 为 <strong>${countBeforeT <= 2 ? '真' : '假'}</strong>！` +
          ` 理论平均到达 λt = <strong>${(lam * t).toFixed(2)}</strong> 次。`;
      };
      lamIn.addEventListener('input', () => { regen(); draw(); });
      tIn.addEventListener('input', draw);
      simBtn.addEventListener('click', () => { regen(); draw(); });
      currentRedraw = draw;
      draw();
      return;
    }

    if (kind === 'nonhomArea') {
      const aIn = document.getElementById('vis-na-a');
      const bIn = document.getElementById('vis-na-b');
      const canvas = document.getElementById('vis-na-canvas');
      if (!canvas) return;
      // 模拟 3.9 题：0<=u<3: 5+5u; 3<=u<=5: 20
      const lamFn = u => (u < 3 ? 5 + 5 * u : 20);
      const cumFn = u => (u <= 3 ? 5 * u + 2.5 * u * u : 37.5 + 20 * (u - 3));
      const draw = () => {
        let a = Number(aIn.value);
        let b = Number(bIn.value);
        if (b <= a) { b = Math.min(5, a + 0.25); bIn.value = b; }
        document.getElementById('vis-na-a-val').textContent = a.toFixed(2);
        document.getElementById('vis-na-b-val').textContent = b.toFixed(2);

        const { ctx, width, height } = setupCanvas(canvas, 220);
        const padL = 44, padR = 20, padT = 20, padB = 34;
        const px = u => padL + (u / 5) * (width - padL - padR);
        const py = v => height - padB - (v / 24) * (height - padT - padB);

        // 积分阴影面积
        ctx.fillStyle = 'rgba(40, 91, 70, 0.22)';
        ctx.beginPath();
        ctx.moveTo(px(a), py(0));
        for (let i = 0; i <= 80; i++) {
          const u = a + (b - a) * (i / 80);
          ctx.lineTo(px(u), py(lamFn(u)));
        }
        ctx.lineTo(px(b), py(0));
        ctx.closePath();
        ctx.fill();

        // 坐标轴
        ctx.strokeStyle = '#9aa89e';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(px(0), py(24)); ctx.lineTo(px(0), py(0)); ctx.lineTo(px(5), py(0));
        ctx.stroke();

        ctx.fillStyle = '#45584d';
        ctx.font = '12px sans-serif';
        for (let u = 0; u <= 5; u++) ctx.fillText(u + 'h', px(u) - 6, height - 12);
        for (const v of [0, 10, 20]) ctx.fillText(String(v), 12, py(v) + 4);
        ctx.fillText('λ(u)', 8, 16);

        // 曲线
        ctx.strokeStyle = '#285b46';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px(0), py(lamFn(0)));
        ctx.lineTo(px(3), py(lamFn(3)));
        ctx.lineTo(px(5), py(lamFn(5)));
        ctx.stroke();

        const area = cumFn(b) - cumFn(a);
        const p0 = Math.exp(-area);
        document.getElementById('vis-na-out').innerHTML =
          `区间 [${a.toFixed(2)}, ${b.toFixed(2)}] 阴影面积（平均到达数）Λ = <strong>${area.toFixed(3)}</strong> 人，` +
          `无人到达概率 e<sup>−Λ</sup> = <strong>${p0 < 0.001 ? p0.toExponential(2) : p0.toFixed(4)}</strong>。`;
      };
      aIn.addEventListener('input', draw);
      bIn.addEventListener('input', draw);
      currentRedraw = draw;
      draw();
      return;
    }

    if (kind === 'markovGraph') {
      const p12In = document.getElementById('vis-mk-p12');
      const p21In = document.getElementById('vis-mk-p21');
      const nIn = document.getElementById('vis-mk-n');
      const svgHost = document.getElementById('vis-mk-svg');
      if (!svgHost) return;
      const draw = () => {
        const p12 = Number(p12In.value);
        const p21 = Number(p21In.value);
        const p11 = +(1 - p12).toFixed(2);
        const p22 = +(1 - p21).toFixed(2);
        const n = Number(nIn.value);
        document.getElementById('vis-mk-p12-val').textContent = p12.toFixed(2);
        document.getElementById('vis-mk-p21-val').textContent = p21.toFixed(2);
        document.getElementById('vis-mk-n-val').textContent = String(n);

        // 计算 p(n) = p(0) P^n，起点 p(0)=(1, 0)
        let probSun = 1, probRain = 0;
        for (let step = 0; step < n; step++) {
          const ns = probSun * p11 + probRain * p21;
          const nr = probSun * p12 + probRain * p22;
          probSun = ns; probRain = nr;
        }
        const piSun = p21 / (p12 + p21);
        const piRain = p12 / (p12 + p21);

        svgHost.innerHTML = `<svg viewBox="0 0 560 175" width="100%" role="img" aria-label="两状态马氏链有向转移图">
          <defs>
            <marker id="mk-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#285b46"></path>
            </marker>
            <marker id="mk-arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#af5d25"></path>
            </marker>
          </defs>
          <!-- 自环 -->
          <path d="M 118 68 C 70 15, 166 15, 134 62" fill="none" stroke="#285b46" stroke-width="2" marker-end="url(#mk-arr)"/>
          <text x="115" y="24" text-anchor="middle" font-size="13" fill="#285b46" font-weight="600">p₁₁=${p11.toFixed(2)}</text>
          <path d="M 426 62 C 394 15, 490 15, 442 68" fill="none" stroke="#285b46" stroke-width="2" marker-end="url(#mk-arr)"/>
          <text x="445" y="24" text-anchor="middle" font-size="13" fill="#285b46" font-weight="600">p₂₂=${p22.toFixed(2)}</text>
          <!-- 互跳箭头 -->
          <path d="M 164 82 Q 280 42 396 82" fill="none" stroke="#af5d25" stroke-width="2.4" marker-end="url(#mk-arr-amber)"/>
          <text x="280" y="55" text-anchor="middle" font-size="13" fill="#af5d25" font-weight="600">p₁₂=${p12.toFixed(2)}</text>
          <path d="M 396 112 Q 280 152 164 112" fill="none" stroke="#285b46" stroke-width="2.4" marker-end="url(#mk-arr)"/>
          <text x="280" y="150" text-anchor="middle" font-size="13" fill="#285b46" font-weight="600">p₂₁=${p21.toFixed(2)}</text>
          <!-- 状态节点 -->
          <circle cx="130" cy="96" r="34" fill="#eaf0e8" stroke="#285b46" stroke-width="2.5"/>
          <text x="130" y="92" text-anchor="middle" font-size="15" font-weight="700" fill="#25352e">晴 (1)</text>
          <text x="130" y="112" text-anchor="middle" font-size="12" fill="#285b46">${(probSun * 100).toFixed(1)}%</text>
          <circle cx="430" cy="96" r="34" fill="#fbf2df" stroke="#af5d25" stroke-width="2.5"/>
          <text x="430" y="92" text-anchor="middle" font-size="15" font-weight="700" fill="#25352e">雨 (2)</text>
          <text x="430" y="112" text-anchor="middle" font-size="12" fill="#af5d25">${(probRain * 100).toFixed(1)}%</text>
        </svg>`;

        document.getElementById('vis-mk-out').innerHTML =
          `第 ${n} 步分布 p(${n}) = (<strong>${probSun.toFixed(4)}</strong>, <strong>${probRain.toFixed(4)}</strong>)｜` +
          `理论平稳分布 π = (<strong>${piSun.toFixed(4)}</strong>, <strong>${piRain.toFixed(4)}</strong>)` +
          `（由 π₁p₁₂=π₂p₂₁ 快速解出）。`;
      };
      p12In.addEventListener('input', draw);
      p21In.addEventListener('input', draw);
      nIn.addEventListener('input', draw);
      draw();
      return;
    }

    if (kind === 'ctmcRates') {
      const aIn = document.getElementById('vis-ct-a');
      const bIn = document.getElementById('vis-ct-b');
      const svgHost = document.getElementById('vis-ct-svg');
      if (!svgHost) return;
      const draw = () => {
        const a = Number(aIn.value);
        const b = Number(bIn.value);
        document.getElementById('vis-ct-a-val').textContent = String(a);
        document.getElementById('vis-ct-b-val').textContent = String(b);
        const total = a + b;
        svgHost.innerHTML = `<svg viewBox="0 0 540 165" width="100%" role="img" aria-label="状态1两条跳转速率图">
          <defs>
            <marker id="ct-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#285b46"></path>
            </marker>
          </defs>
          <line x1="126" y1="74" x2="365" y2="38" stroke="#285b46" stroke-width="2.5" marker-end="url(#ct-arr)"/>
          <text x="245" y="42" text-anchor="middle" font-size="13" fill="#285b46" font-weight="600">q₁₂ = ${a} /h (概率 ${(a / total).toFixed(2)})</text>
          <line x1="126" y1="92" x2="365" y2="128" stroke="#af5d25" stroke-width="2.5" marker-end="url(#ct-arr)"/>
          <text x="245" y="132" text-anchor="middle" font-size="13" fill="#af5d25" font-weight="600">q₁₃ = ${b} /h (概率 ${(b / total).toFixed(2)})</text>
          <circle cx="95" cy="83" r="30" fill="#eaf0e8" stroke="#285b46" stroke-width="2.5"/>
          <text x="95" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="#25352e">状态 1</text>
          <circle cx="402" cy="36" r="24" fill="#fffefb" stroke="#285b46" stroke-width="2"/>
          <text x="402" y="41" text-anchor="middle" font-size="14" font-weight="600" fill="#25352e">状态 2</text>
          <circle cx="402" cy="130" r="24" fill="#fffefb" stroke="#af5d25" stroke-width="2"/>
          <text x="402" y="135" text-anchor="middle" font-size="14" font-weight="600" fill="#25352e">状态 3</text>
        </svg>`;

        document.getElementById('vis-ct-out').innerHTML =
          `Q 矩阵第一行 = (<strong>−${total}</strong>, <strong>${a}</strong>, <strong>${b}</strong>)，行和严格等于 0。` +
          ` 状态 1 的平均停留时间 = 1/${total} 小时（<strong>${(60 / total).toFixed(1)} 分钟</strong>）。`;
      };
      aIn.addEventListener('input', draw);
      bIn.addEventListener('input', draw);
      draw();
      return;
    }

    if (kind === 'mm1Queue') {
      const modeSel = document.getElementById('vis-mq-mode');
      const lamIn = document.getElementById('vis-mq-lam');
      const muIn = document.getElementById('vis-mq-mu');
      const canvas = document.getElementById('vis-mq-canvas');
      if (!canvas) return;
      const draw = () => {
        const mode = modeSel.value;
        const lam = Number(lamIn.value);
        const mu = Number(muIn.value);
        const rho = lam / mu;
        document.getElementById('vis-mq-lam-val').textContent = lam.toFixed(1);
        document.getElementById('vis-mq-mu-val').textContent = mu.toFixed(1);

        const { ctx, width, height } = setupCanvas(canvas, 220);
        const padL = 42, padR = 20, padT = 20, padB = 34;

        if (mode === 'inf' && rho >= 1) {
          ctx.fillStyle = '#faeeea';
          ctx.fillRect(padL, padT, width - padL - padR, height - padT - padB);
          ctx.fillStyle = '#8d3e35';
          ctx.font = 'bold 16px sans-serif';
          ctx.fillText('⚠ ρ = λ/μ = ' + rho.toFixed(2) + ' ≥ 1，无限队列发散，不存在稳态分布！', padL + 18, height / 2);
          document.getElementById('vis-mq-out').innerHTML =
            `<span class="warn-text">到达率 ≥ 服务率（ρ=${rho.toFixed(2)}），无限容量 M/M/1 队列会无限排长队；若切换上方为“有限容量 M/M/1/3”，则稳态依然存在！</span>`;
          return;
        }

        const states = mode === 'cap3' ? [0, 1, 2, 3] : [0, 1, 2, 3, 4, 5, 6, 7];
        let probs = [];
        if (mode === 'cap3') {
          const sum = 1 + rho + rho ** 2 + rho ** 3;
          probs = states.map(n => (rho ** n) / sum);
        } else {
          probs = states.map(n => (1 - rho) * (rho ** n));
        }

        const maxP = Math.max(0.5, ...probs) * 1.1;
        const barAreaW = width - padL - padR;
        const stepW = barAreaW / states.length;
        const barW = Math.min(44, stepW * 0.62);

        ctx.strokeStyle = '#9aa89e';
        ctx.beginPath();
        ctx.moveTo(padL, padT); ctx.lineTo(padL, height - padB); ctx.lineTo(width - padR, height - padB);
        ctx.stroke();

        states.forEach((n, idx) => {
          const p = probs[idx];
          const x = padL + idx * stepW + (stepW - barW) / 2;
          const barH = (p / maxP) * (height - padT - padB);
          const y = height - padB - barH;
          ctx.fillStyle = (mode === 'cap3' && n === 3) ? '#af5d25' : '#285b46';
          ctx.fillRect(x, y, barW, barH);
          ctx.fillStyle = '#25352e';
          ctx.font = '12px sans-serif';
          ctx.fillText((p * 100).toFixed(1) + '%', x + 2, y - 5);
          ctx.fillText('n=' + n, x + barW / 2 - 10, height - 14);
        });

        if (mode === 'inf') {
          const L = lam / (mu - lam);
          const Wmin = 60 / (mu - lam);
          document.getElementById('vis-mq-out').innerHTML =
            `ρ = <strong>${rho.toFixed(3)}</strong> &lt; 1｜平均队长 L = <strong>${L.toFixed(2)}</strong> 人，` +
            `平均逗留 W = <strong>${Wmin.toFixed(1)}</strong> 分钟。`;
        } else {
          const L = probs.reduce((s, p, n) => s + n * p, 0);
          const lamEff = lam * (1 - probs[3]);
          const Wmin = 60 * L / lamEff;
          document.getElementById('vis-mq-out').innerHTML =
            `有限容量 ρ = <strong>${rho.toFixed(2)}</strong>｜满员拒绝概率 π₃ = <strong>${(probs[3] * 100).toFixed(1)}%</strong>，` +
            `实际有效到达率 λ_eff = ${lamEff.toFixed(2)} 人/h，平均人数 L = <strong>${L.toFixed(2)}</strong>，逗留 W = <strong>${Wmin.toFixed(1)}</strong> 分钟。`;
        }
      };
      modeSel.addEventListener('change', draw);
      lamIn.addEventListener('input', draw);
      muIn.addEventListener('input', draw);
      currentRedraw = draw;
      draw();
      return;
    }

    if (kind === 'convexSecant') {
      const fnSel = document.getElementById('vis-cv-fn');
      const aIn = document.getElementById('vis-cv-a');
      const bIn = document.getElementById('vis-cv-b');
      const tIn = document.getElementById('vis-cv-t');
      const canvas = document.getElementById('vis-cv-canvas');
      if (!canvas) return;
      const draw = () => {
        const isConvex = fnSel.value === 'convex';
        const f = x => isConvex ? x * x : 0.25 * x * x + 1.2 * Math.sin(2 * x);
        const a = Number(aIn.value);
        const b = Number(bIn.value);
        const t = Number(tIn.value);
        document.getElementById('vis-cv-a-val').textContent = a.toFixed(1);
        document.getElementById('vis-cv-b-val').textContent = b.toFixed(1);
        document.getElementById('vis-cv-t-val').textContent = t.toFixed(2);

        const { ctx, width, height } = setupCanvas(canvas, 230);
        const padL = 40, padR = 20, padT = 20, padB = 30;
        const px = x => padL + ((x + 2.8) / 5.6) * (width - padL - padR);
        const py = y => height - padB - ((y + 1.5) / 8.5) * (height - padT - padB);

        ctx.strokeStyle = '#adbcae';
        ctx.beginPath();
        ctx.moveTo(px(-2.8), py(0)); ctx.lineTo(px(2.8), py(0));
        ctx.moveTo(px(0), py(-1.5)); ctx.lineTo(px(0), py(7));
        ctx.stroke();

        // 曲线
        ctx.strokeStyle = '#285b46';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 140; i++) {
          const x = -2.7 + i * 5.4 / 140;
          const y = f(x);
          if (i === 0) ctx.moveTo(px(x), py(y)); else ctx.lineTo(px(x), py(y));
        }
        ctx.stroke();

        const fa = f(a), fb = f(b);
        const xt = (1 - t) * a + t * b;
        const fxt = f(xt);
        const lineY = (1 - t) * fa + t * fb;

        // 割线
        ctx.strokeStyle = '#af5d25';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(px(a), py(fa)); ctx.lineTo(px(b), py(fb)); ctx.stroke();
        ctx.setLineDash([]);

        // 点
        [[a, fa, '#285b46'], [b, fb, '#285b46'], [xt, lineY, '#af5d25'], [xt, fxt, '#8d3e35']].forEach(([x, y, c]) => {
          ctx.fillStyle = c; ctx.beginPath(); ctx.arc(px(x), py(y), 5, 0, Math.PI * 2); ctx.fill();
        });

        // 竖向虚线比较
        ctx.strokeStyle = '#8d3e35';
        ctx.beginPath(); ctx.moveTo(px(xt), py(lineY)); ctx.lineTo(px(xt), py(fxt)); ctx.stroke();

        const ok = fxt <= lineY + 1e-9;
        document.getElementById('vis-cv-out').innerHTML =
          `在插值点 x=${xt.toFixed(2)}：曲线高度 f(x)=<strong>${fxt.toFixed(2)}</strong>，直尺割线高度=<strong>${lineY.toFixed(2)}</strong>。` +
          (ok ? ' 曲线 ≤ 割线 ✓（符合凸性不等式）。' : ' <span class="warn-text">曲线严格高于割线 ✗（证明该函数非凸！）。</span>');
      };
      fnSel.addEventListener('change', draw);
      aIn.addEventListener('input', draw);
      bIn.addEventListener('input', draw);
      tIn.addEventListener('input', draw);
      currentRedraw = draw;
      draw();
      return;
    }

    if (kind === 'gradContour') {
      const kIn = document.getElementById('vis-gc-k');
      const sIn = document.getElementById('vis-gc-s');
      const canvas = document.getElementById('vis-gc-canvas');
      if (!canvas) return;
      const draw = () => {
        const kappa = Number(kIn.value);
        const steps = Number(sIn.value);
        document.getElementById('vis-gc-k-val').textContent = kappa.toFixed(1);
        document.getElementById('vis-gc-s-val').textContent = String(steps);

        const { ctx, width, height } = setupCanvas(canvas, 260);
        const cx = width / 2, cy = height / 2;
        const scale = Math.min(width / 9.5, height / 5.2);
        const px = x => cx + x * scale;
        const py = y => cy - y * scale;

        // 等高线椭圆 0.5(x^2 + kappa y^2) = c
        [0.4, 1.2, 2.5, 4.5, 7.2, 10.5].forEach(c => {
          const rx = Math.sqrt(2 * c) * scale;
          const ry = Math.sqrt(2 * c / kappa) * scale;
          ctx.strokeStyle = '#cfd8cd';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
        });

        // 坐标轴
        ctx.strokeStyle = '#adbcae';
        ctx.beginPath(); ctx.moveTo(12, cy); ctx.lineTo(width - 12, cy); ctx.moveTo(cx, 12); ctx.lineTo(cx, height - 12); ctx.stroke();

        // 计算最速下降轨迹，起点 (3.6, 1.5)
        let x = 3.6, y = 1.4;
        const pts = [[x, y]];
        for (let i = 0; i < steps; i++) {
          const gx = x, gy = kappa * y;
          const alpha = (gx * gx + gy * gy) / (gx * gx + kappa * gy * gy);
          x = x - alpha * gx;
          y = y - alpha * gy;
          pts.push([x, y]);
        }

        // 画轨迹
        for (let i = 0; i < pts.length - 1; i++) {
          drawArrow(ctx, px(pts[i][0]), py(pts[i][1]), px(pts[i + 1][0]), py(pts[i + 1][1]), '#af5d25', 2.2);
        }
        pts.forEach((p, idx) => {
          ctx.fillStyle = idx === 0 ? '#285b46' : '#af5d25';
          ctx.beginPath(); ctx.arc(px(p[0]), py(p[1]), idx === 0 ? 5.5 : 3.5, 0, Math.PI * 2); ctx.fill();
        });
        // 最低点
        ctx.fillStyle = '#285b46';
        ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, Math.PI * 2); ctx.fill();

        const last = pts[pts.length - 1];
        const fLast = 0.5 * (last[0] ** 2 + kappa * last[1] ** 2);
        document.getElementById('vis-gc-out').innerHTML =
          `条件数 κ = ${kappa.toFixed(1)}，走完 ${steps} 步后停在 (${last[0].toFixed(2)}, ${last[1].toFixed(2)})，函数值 = <strong>${fLast.toFixed(4)}</strong>（κ=1 时 1 步即达原点，κ 越大锯齿越多！）。`;
      };
      kIn.addEventListener('input', draw);
      sIn.addEventListener('input', draw);
      currentRedraw = draw;
      draw();
      return;
    }

    if (kind === 'stepLengthArmijo' || kind === 'stepLength') {
      const aIn = document.getElementById('vis-sa-a');
      const halveBtn = document.getElementById('vis-sa-halve');
      const resetBtn = document.getElementById('vis-sa-reset');
      const canvas = document.getElementById('vis-sa-canvas');
      if (!canvas) return;
      // f(x) = (x-2)^2, x0=0, f0=4, g0=-4, d=4 => x(alpha)=4*alpha, g0*d = -16, sigma=0.25
      const sigma = 0.25;
      const draw = () => {
        const alpha = Number(aIn.value);
        document.getElementById('vis-sa-a-val').textContent = alpha.toFixed(2);
        const xNew = 4 * alpha;
        const fNew = (xNew - 2) ** 2;
        const armijoLine = a => 4 + sigma * a * (-16);

        const { ctx, width, height } = setupCanvas(canvas, 220);
        const padL = 42, padR = 20, padT = 18, padB = 30;
        const px = v => padL + (v / 5.2) * (width - padL - padR);
        const py = v => height - padB - ((v + 1) / 11) * (height - padT - padB);

        ctx.strokeStyle = '#adbcae';
        ctx.beginPath();
        ctx.moveTo(px(0), py(9.5)); ctx.lineTo(px(0), py(0)); ctx.lineTo(px(5.1), py(0));
        ctx.stroke();
        ctx.fillStyle = '#45584d'; ctx.font = '12px sans-serif';
        for (let t = 0; t <= 5; t++) ctx.fillText(String(t), px(t) - 4, height - 10);

        // 抛物线
        ctx.strokeStyle = '#285b46'; ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 100; i++) {
          const x = i * 5 / 100;
          const y = (x - 2) ** 2;
          if (i === 0) ctx.moveTo(px(x), py(y)); else ctx.lineTo(px(x), py(y));
        }
        ctx.stroke();

        // Armijo 门槛红线 f0 + sigma * (x/4) * (-16) = 4 - 4 * sigma * x = 4 - x
        ctx.strokeStyle = '#8d3e35'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(px(0), py(4)); ctx.lineTo(px(4.8), py(4 - 4 * sigma * 4.8)); ctx.stroke();
        ctx.setLineDash([]);

        // 起点和试探点
        ctx.fillStyle = '#758a7c'; ctx.beginPath(); ctx.arc(px(0), py(4), 5, 0, Math.PI * 2); ctx.fill();
        const pass = fNew <= armijoLine(alpha) + 1e-9;
        ctx.fillStyle = pass ? '#285b46' : '#af5d25';
        ctx.beginPath(); ctx.arc(px(xNew), py(fNew), 6.5, 0, Math.PI * 2); ctx.fill();

        document.getElementById('vis-sa-out').innerHTML =
          `α=${alpha.toFixed(2)}，落点 x=${xNew.toFixed(2)}，实际值 f=<strong>${fNew.toFixed(2)}</strong>，Armijo 及格线=<strong>${armijoLine(alpha).toFixed(2)}</strong>：` +
          (pass ? ' 满足 f ≤ 门槛 ✓（可接受）' : ' <span class="warn-text">高于及格线 ✗（步长过头，需继续减半回溯！）</span>');
      };
      aIn.addEventListener('input', draw);
      halveBtn.addEventListener('click', () => {
        aIn.value = Math.max(0.05, Number(aIn.value) / 2).toFixed(2);
        draw();
      });
      resetBtn.addEventListener('click', () => { aIn.value = '1.00'; draw(); });
      currentRedraw = draw;
      draw();
      return;
    }

    if (kind === 'goldenSection') {
      const nextBtn = document.getElementById('vis-gs-next');
      const resetBtn = document.getElementById('vis-gs-reset');
      const canvas = document.getElementById('vis-gs-canvas');
      if (!canvas) return;
      const f = x => (x - 3.2) ** 2 + 1;
      const tau = 0.6180339887;
      let a = 0, b = 10, round = 0;
      const draw = () => {
        const p = a + (1 - tau) * (b - a);
        const q = a + tau * (b - a);
        const fp = f(p), fq = f(q);
        const { ctx, width, height } = setupCanvas(canvas, 220);
        const padL = 36, padR = 20, padT = 18, padB = 34;
        const px = x => padL + (x / 10) * (width - padL - padR);
        const py = y => height - padB - (y / 48) * (height - padT - padB);

        // 当前保留区间底色
        ctx.fillStyle = '#eaf0e8';
        ctx.fillRect(px(a), padT, px(b) - px(a), height - padT - padB);

        ctx.strokeStyle = '#adbcae';
        ctx.beginPath(); ctx.moveTo(px(0), py(0)); ctx.lineTo(px(10), py(0)); ctx.stroke();

        // 曲线
        ctx.strokeStyle = '#285b46'; ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 100; i++) {
          const x = i * 0.1;
          if (i === 0) ctx.moveTo(px(x), py(f(x))); else ctx.lineTo(px(x), py(f(x)));
        }
        ctx.stroke();

        // p 和 q
        [[p, fp, 'p', '#af5d25'], [q, fq, 'q', '#285b46']].forEach(([x, y, lab, c]) => {
          ctx.strokeStyle = c; ctx.setLineDash([4, 3]);
          ctx.beginPath(); ctx.moveTo(px(x), py(0)); ctx.lineTo(px(x), py(y)); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = c; ctx.beginPath(); ctx.arc(px(x), py(y), 5.5, 0, Math.PI * 2); ctx.fill();
          ctx.font = 'bold 12px sans-serif';
          ctx.fillText(lab + '=' + x.toFixed(2), px(x) - 18, height - 10);
        });

        const dropMsg = fp <= fq ? 'φ(p) ≤ φ(q)，下轮砍掉右段 [q, b]，保留 [a, q]' : 'φ(p) > φ(q)，下轮砍掉左段 [a, p]，保留 [p, b]';
        document.getElementById('vis-gs-out').innerHTML =
          `第 ${round} 轮：区间 [${a.toFixed(2)}, ${b.toFixed(2)}]，宽度 ${(b - a).toFixed(2)}；` +
          `φ(p)=${fp.toFixed(2)}，φ(q)=${fq.toFixed(2)} → <strong>${dropMsg}</strong>。`;
      };
      nextBtn.addEventListener('click', () => {
        if (b - a < 0.08) return;
        const p = a + (1 - tau) * (b - a);
        const q = a + tau * (b - a);
        if (f(p) <= f(q)) b = q; else a = p;
        round++;
        draw();
      });
      resetBtn.addEventListener('click', () => { a = 0; b = 10; round = 0; draw(); });
      currentRedraw = draw;
      draw();
      return;
    }

    if (kind === 'newtonCompare') {
      const kIn = document.getElementById('vis-nc-k');
      const sdChk = document.getElementById('vis-nc-sd');
      const cgChk = document.getElementById('vis-nc-cg');
      const nwChk = document.getElementById('vis-nc-nw');
      const canvas = document.getElementById('vis-nc-canvas');
      if (!canvas) return;
      const draw = () => {
        const kappa = Number(kIn.value);
        document.getElementById('vis-nc-k-val').textContent = String(kappa);
        const { ctx, width, height } = setupCanvas(canvas, 260);
        const cx = width / 2, cy = height / 2;
        const scale = Math.min(width / 10.5, height / 5.2);
        const px = x => cx + x * scale;
        const py = y => cy - y * scale;

        [0.6, 2.0, 4.5, 8.0, 12.5].forEach(c => {
          ctx.strokeStyle = '#d3dcd2'; ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.ellipse(cx, cy, Math.sqrt(2 * c) * scale, Math.sqrt(2 * c / kappa) * scale, 0, 0, Math.PI * 2);
          ctx.stroke();
        });
        ctx.strokeStyle = '#adbcae';
        ctx.beginPath(); ctx.moveTo(10, cy); ctx.lineTo(width - 10, cy); ctx.moveTo(cx, 10); ctx.lineTo(cx, height - 10); ctx.stroke();

        const x0 = 4.0, y0 = 1.5;

        // 1. 最速下降（最多 10 步）
        if (sdChk.checked) {
          let x = x0, y = y0;
          const pts = [[x, y]];
          for (let i = 0; i < 10; i++) {
            const gx = x, gy = kappa * y;
            const a = (gx * gx + gy * gy) / (gx * gx + kappa * gy * gy);
            x -= a * gx; y -= a * gy;
            pts.push([x, y]);
          }
          for (let i = 0; i < pts.length - 1; i++) drawArrow(ctx, px(pts[i][0]), py(pts[i][1]), px(pts[i + 1][0]), py(pts[i + 1][1]), '#c87f47', 1.8);
        }

        // 2. 共轭梯度 FR（2 步精确到 (0,0)）
        if (cgChk.checked) {
          let gx = x0, gy = kappa * y0;
          let dx = -gx, dy = -gy;
          const a0 = -(gx * dx + gy * dy) / (dx * dx + kappa * dy * dy);
          const x1 = x0 + a0 * dx, y1 = y0 + a0 * dy;
          const gx1 = x1, gy1 = kappa * y1;
          const beta = (gx1 * gx1 + gy1 * gy1) / (gx * gx + gy * gy);
          const dx1 = -gx1 + beta * dx, dy1 = -gy1 + beta * dy;
          const a1 = -(gx1 * dx1 + gy1 * dy1) / (dx1 * dx1 + kappa * dy1 * dy1);
          const x2 = x1 + a1 * dx1, y2 = y1 + a1 * dy1;
          drawArrow(ctx, px(x0), py(y0), px(x1), py(y1), '#285b46', 2.6);
          drawArrow(ctx, px(x1), py(y1), px(x2), py(y2), '#285b46', 2.6);
          ctx.fillStyle = '#285b46'; ctx.beginPath(); ctx.arc(px(x1), py(y1), 4.5, 0, Math.PI * 2); ctx.fill();
        }

        // 3. 牛顿法（1 步直达中心）
        if (nwChk.checked) {
          drawArrow(ctx, px(x0), py(y0), cx, cy, '#614896', 2.6);
        }

        ctx.fillStyle = '#25352e'; ctx.beginPath(); ctx.arc(px(x0), py(y0), 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#25352e'; ctx.font = '12px sans-serif'; ctx.fillText('起点', px(x0) + 6, py(y0) - 6);
        document.getElementById('vis-nc-out').innerHTML =
          `同样从 (4, 1.5) 出发：<strong>牛顿法</strong>只需 1 步直达 (0,0)；<strong>FR 共轭梯度</strong>严格 2 步直达 (0,0)；<strong>最速下降</strong>走 10 步还在沿锯齿爬行。`;
      };
      kIn.addEventListener('input', draw);
      sdChk.addEventListener('change', draw);
      cgChk.addEventListener('change', draw);
      nwChk.addEventListener('change', draw);
      currentRedraw = draw;
      draw();
      return;
    }

    if (kind === 'trustRegion') {
      const dIn = document.getElementById('vis-tr-d');
      const canvas = document.getElementById('vis-tr-canvas');
      if (!canvas) return;
      // q(d) = -3 d1 - 1.5 d2 + 0.5*(1 d1^2 + 3 d2^2) => unconstrained min at d1=3, d2=0.5 (dist ≈ 3.04)
      const g1 = -3, g2 = -1.5, b1 = 1, b2 = 3;
      const draw = () => {
        const delta = Number(dIn.value);
        document.getElementById('vis-tr-d-val').textContent = delta.toFixed(1);
        const { ctx, width, height } = setupCanvas(canvas, 260);
        const ox = width * 0.28, oy = height * 0.62;
        const scale = Math.min(width / 7.5, height / 4.8);
        const px = x => ox + x * scale;
        const py = y => oy - y * scale;

        // 二次模型谷底 (3, 0.5) 周围等高线
        const minX = 3, minY = 0.5;
        [0.4, 1.2, 2.5, 4.5, 7.0].forEach(c => {
          ctx.strokeStyle = '#d3dcd2'; ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.ellipse(px(minX), py(minY), Math.sqrt(2 * c / b1) * scale, Math.sqrt(2 * c / b2) * scale, 0, 0, Math.PI * 2);
          ctx.stroke();
        });

        // 信赖域圆圈
        ctx.fillStyle = 'rgba(40, 91, 70, 0.12)';
        ctx.strokeStyle = '#285b46';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(ox, oy, delta * scale, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // 计算柯西点 d^C = -t g
        const gNorm = Math.hypot(g1, g2);
        const gBg = g1 * g1 * b1 + g2 * g2 * b2;
        const tStar = (gNorm * gNorm) / gBg;
        const tMax = delta / gNorm;
        const tC = Math.min(tStar, tMax);
        const dc1 = -tC * g1, dc2 = -tC * g2;

        // 找信赖域圆内精确最优解 d*（一维二分 λ≥0 使 ||(b+λ)^(-1)(-g)|| <= delta）
        let dStar1 = minX, dStar2 = minY;
        if (Math.hypot(minX, minY) > delta) {
          let lo = 0, hi = 20;
          for (let it = 0; it < 40; it++) {
            const mid = (lo + hi) / 2;
            const x = -g1 / (b1 + mid), y = -g2 / (b2 + mid);
            if (Math.hypot(x, y) > delta) lo = mid; else hi = mid;
          }
          const lam = (lo + hi) / 2;
          dStar1 = -g1 / (b1 + lam);
          dStar2 = -g2 / (b2 + lam);
        }

        // 画负梯度射线，柯西点，d*，无约束谷底
        drawArrow(ctx, ox, oy, px(dc1), py(dc2), '#af5d25', 2.4);
        drawArrow(ctx, ox, oy, px(dStar1), py(dStar2), '#285b46', 2.4);

        ctx.fillStyle = '#25352e'; ctx.beginPath(); ctx.arc(px(minX), py(minY), 5, 0, Math.PI * 2); ctx.fill();
        ctx.font = '12px sans-serif'; ctx.fillText('无约束谷底', px(minX) + 7, py(minY) + 4);
        ctx.fillStyle = '#af5d25'; ctx.fillText('柯西点 dᶜ', px(dc1) - 10, py(dc2) - 10);
        ctx.fillStyle = '#285b46'; ctx.fillText('最优步 d*', px(dStar1) + 6, py(dStar2) + 14);

        document.getElementById('vis-tr-out').innerHTML =
          `半径 Δ=${delta.toFixed(1)}：信赖域最优步 d*=(<strong>${dStar1.toFixed(2)}, ${dStar2.toFixed(2)}</strong>)，` +
          `柯西点 dᶜ=(<strong>${dc1.toFixed(2)}, ${dc2.toFixed(2)}</strong>)` +
          (Math.hypot(minX, minY) <= delta ? '（谷底已在圈内，d* 直接取到无约束最低点！）' : '（谷底在圈外，d* 贴在绿色圆周边界上）。');
      };
      dIn.addEventListener('input', draw);
      currentRedraw = draw;
      draw();
      return;
    }

    if (kind === 'kktGeometry') {
      const aIn = document.getElementById('vis-kk-a');
      const bIn = document.getElementById('vis-kk-b');
      const canvas = document.getElementById('vis-kk-canvas');
      if (!canvas) return;
      // min (x-a)^2 + (y-b)^2 s.t. g(x,y)=2-x-y >= 0 (即 x+y <= 2)
      const draw = () => {
        const a = Number(aIn.value);
        const b = Number(bIn.value);
        document.getElementById('vis-kk-a-val').textContent = a.toFixed(1);
        document.getElementById('vis-kk-b-val').textContent = b.toFixed(1);

        const { ctx, width, height } = setupCanvas(canvas, 260);
        const padL = 42, padB = 30;
        const scale = Math.min((width - 80) / 4.2, (height - 50) / 4.2);
        const px = x => padL + (x + 0.8) * scale;
        const py = y => height - padB - (y + 0.8) * scale;

        // 可行域 x+y <= 2 阴影
        ctx.fillStyle = 'rgba(40, 91, 70, 0.14)';
        ctx.beginPath();
        ctx.moveTo(px(-1), py(3));
        ctx.lineTo(px(3), py(-1));
        ctx.lineTo(px(-1), py(-1));
        ctx.closePath();
        ctx.fill();

        // 坐标轴与边界直线 x+y=2
        ctx.strokeStyle = '#adbcae'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px(-0.8), py(0)); ctx.lineTo(px(3.2), py(0)); ctx.moveTo(px(0), py(-0.8)); ctx.lineTo(px(0), py(3.2)); ctx.stroke();
        ctx.strokeStyle = '#285b46'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(px(-0.6), py(2.6)); ctx.lineTo(px(2.6), py(-0.6)); ctx.stroke();

        // 计算最优点与乘子
        const inside = (a + b <= 2);
        const xStar = inside ? a : a - (a + b - 2) / 2;
        const yStar = inside ? b : b - (a + b - 2) / 2;
        const lam = inside ? 0 : (a + b - 2);
        const rad = Math.hypot(xStar - a, yStar - b);

        if (rad > 0.05) {
          ctx.strokeStyle = '#af5d25'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(px(a), py(b), rad * scale, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);
        }

        // 目标圆心
        ctx.fillStyle = '#8d3e35'; ctx.beginPath(); ctx.arc(px(a), py(b), 5, 0, Math.PI * 2); ctx.fill();
        ctx.font = '12px sans-serif'; ctx.fillText('目标中心(a,b)', px(a) + 7, py(b) - 4);

        // 最优点与梯度向量
        ctx.fillStyle = '#285b46'; ctx.beginPath(); ctx.arc(px(xStar), py(yStar), 6, 0, Math.PI * 2); ctx.fill();
        if (!inside) {
          // ∇g = (-1, -1) 指向可行域内部；∇f = (2(x*-a), 2(y*-b)) 与 ∇g 同向！
          drawArrow(ctx, px(xStar), py(yStar), px(xStar - 0.6), py(yStar - 0.6), '#285b46', 2.4);
          ctx.fillStyle = '#285b46'; ctx.fillText('∇f = λ∇g（同向对齐）', px(xStar - 0.6) - 65, py(yStar - 0.6) + 18);
        }

        document.getElementById('vis-kk-out').innerHTML = inside
          ? `圆心已在可行域内部（g &gt; 0）：互补松弛强制 <strong>λ = 0</strong>，最优解直接取圆心 (<strong>${xStar.toFixed(2)}, ${yStar.toFixed(2)}</strong>)。`
          : `圆心在边界外（约束有效 g = 0）：最优解卡在边界投影 (<strong>${xStar.toFixed(2)}, ${yStar.toFixed(2)}</strong>)，等高线圆与斜线相切，乘子 <strong>λ = ${lam.toFixed(2)} &gt; 0</strong>（∇f 与 ∇g 共线同向）。`;
      };
      aIn.addEventListener('input', draw);
      bIn.addEventListener('input', draw);
      currentRedraw = draw;
      draw();
      return;
    }

    if (kind === 'penaltyTrack') {
      const modeSel = document.getElementById('vis-ptk-mode');
      const pIn = document.getElementById('vis-ptk-p');
      const pLbl = document.getElementById('vis-ptk-slider-label');
      const canvas = document.getElementById('vis-ptk-canvas');
      if (!canvas) return;
      const syncSlider = () => {
        if (modeSel.value === 'ext') {
          pIn.min = '1'; pIn.max = '30'; pIn.step = '1'; pIn.value = '3';
        } else {
          pIn.min = '0.05'; pIn.max = '1.20'; pIn.step = '0.05'; pIn.value = '0.40';
        }
      };
      const draw = () => {
        const isExt = modeSel.value === 'ext';
        const val = Number(pIn.value);
        document.getElementById('vis-ptk-val').textContent = isExt ? String(val) : val.toFixed(2);
        const { ctx, width, height } = setupCanvas(canvas, 220);
        const padL = 40, padR = 20, padT = 18, padB = 30;
        const xMin = isExt ? -0.4 : 0.03, xMax = isExt ? 1.8 : 2.2;
        const yMax = isExt ? 4.5 : 3.5;
        const px = x => padL + ((x - xMin) / (xMax - xMin)) * (width - padL - padR);
        const py = y => height - padB - (Math.min(yMax, Math.max(-0.5, y)) + 0.5) / (yMax + 0.5) * (height - padT - padB);

        ctx.strokeStyle = '#adbcae';
        ctx.beginPath(); ctx.moveTo(px(xMin), py(0)); ctx.lineTo(px(xMax), py(0)); ctx.stroke();

        // 目标约束线 x=1 或 x=0
        const targetX = isExt ? 1 : 0.03;
        ctx.strokeStyle = '#8d3e35'; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(px(targetX), padT); ctx.lineTo(px(targetX), height - padB); ctx.stroke();
        ctx.setLineDash([]);

        // 曲线
        ctx.strokeStyle = '#285b46'; ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const x = xMin + (xMax - xMin) * (i / 120);
          const y = isExt ? x * x + val * (x - 1) ** 2 : x - val * Math.log(x);
          if (i === 0) ctx.moveTo(px(x), py(y)); else ctx.lineTo(px(x), py(y));
        }
        ctx.stroke();

        const xOpt = isExt ? val / (1 + val) : val;
        const yOpt = isExt ? xOpt * xOpt + val * (xOpt - 1) ** 2 : xOpt - val * Math.log(xOpt);
        ctx.fillStyle = '#af5d25'; ctx.beginPath(); ctx.arc(px(xOpt), py(yOpt), 6, 0, Math.PI * 2); ctx.fill();

        document.getElementById('vis-ptk-out').innerHTML = isExt
          ? `外罚因子 r = <strong>${val}</strong> → 当前极小点 x(r) = r/(1+r) = <strong>${xOpt.toFixed(4)}</strong>（站在 x&lt;1 的不可行域一侧，随 r→∞ 逼近真解 x*=1）。`
          : `障碍权重 μ = <strong>${val.toFixed(2)}</strong> → 当前极小点 x(μ) = μ = <strong>${xOpt.toFixed(2)}</strong>（始终留在 x&gt;0 严格内部，随 μ→0⁺ 逼近边界解 x*=0）。`;
      };
      modeSel.addEventListener('change', () => { syncSlider(); draw(); });
      pIn.addEventListener('input', draw);
      currentRedraw = draw;
      draw();
      return;
    }

    if (kind === 'spectrum') {
      const aIn = document.getElementById('spectrum-a');
      const canvas = document.getElementById('spectrum-canvas');
      if (!canvas) return;
      const draw = () => {
        const a = Number(aIn.value);
        const { ctx, width, height } = setupCanvas(canvas, 210);
        ctx.strokeStyle = '#bec9ba'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(46, 24); ctx.lineTo(46, height - 35); ctx.lineTo(width - 23, height - 35); ctx.stroke();
        const x = omega => 46 + (omega + 6) / 12 * (width - 80);
        const y = power => height - 35 - power / 7 * (height - 62);
        ctx.fillStyle = '#647169'; ctx.font = '13px sans-serif';
        ctx.fillText('S(ω)', 6, 17); ctx.fillText('ω', width - 17, height - 12);
        ctx.fillText('0', x(0) - 4, height - 12); ctx.fillText('−6', 40, height - 12); ctx.fillText('6', x(6) - 4, height - 12);
        ctx.beginPath(); ctx.strokeStyle = '#285b46'; ctx.lineWidth = 3;
        for (let i = 0; i <= 300; i++) {
          const omega = -6 + i * 12 / 300;
          const power = 2 * a / (a * a + omega * omega);
          if (i === 0) ctx.moveTo(x(omega), y(power)); else ctx.lineTo(x(omega), y(power));
        }
        ctx.stroke();
        document.getElementById('spectrum-value').value = a.toFixed(1);
        document.getElementById('spectrum-description').textContent =
          `a=${a.toFixed(1)}，零频峰值 S(0)=2/a=${(2 / a).toFixed(3)}。a 越大时域相关衰减越快，频域谱峰越矮越宽（时频反比关系）。`;
      };
      aIn.addEventListener('input', draw);
      currentRedraw = draw;
      draw();
    }
  }

  global.VISUALS = { html, init };
})(window);
