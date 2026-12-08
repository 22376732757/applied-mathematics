/* 《最优化基础》全 12 讲考场决策树思维导图数据
 * 严格对齐课程讲义 mac01.pdf ~ mac12.pdf 与站内符号约定（如 g(x) >= 0, L = f - \lambda g, \lambda >= 0）
 */
(function (global) {
  'use strict';

  global.OPT_MINDMAP_DATA = {
    root: {
      id: 'root',
      theme: 'root',
      badge: '总入口 · 第 01–12 讲',
      priority: 'core',
      title: '拿到一道最优化考题',
      question: '第一步：先圈出决策变量 x、目标 f(x)，再看题目有没有约束条件？',
      why: '考场选方法绝不能靠死背名字。先看“有没有约束”，立刻把 12 讲切进两个完全不同的赛道；只要有不等式约束，第一秒先把所有不等式统一改写成 g(x) ≥ 0。',
      coreFormula: '\\min_{\\mathbf{x}\\in\\mathbb{R}^n} f(\\mathbf{x}) \\quad \\text{s.t.} \\; h_i(\\mathbf{x})=0,\\; g_j(\\mathbf{x})\\ge 0',
      formulas: [
        { label: '标准规划总式', tex: '\\min_{\\mathbf{x}\\in\\mathbb{R}^n} f(\\mathbf{x}) \\quad \\text{s.t.} \\; h_i(\\mathbf{x})=0,\\; g_j(\\mathbf{x})\\ge 0' },
        { label: '全书符号铁律', tex: '\\text{原题给 } x\\le 2 \\implies \\text{立刻改写成 } g(x)=2-x\\ge 0' }
      ],
      diffShort: '两大赛道：无约束(01–07讲) 找下降；有约束(08–12讲) 既要下降又要守规矩',
      sameWithSibling: '所有数值优化的底层目标都是在定义域内找全局或局部极小点。',
      diffFromSibling: [
        '无约束(01–07讲)：只管往下走（让 f(x) 变小），主要发愁走快慢、会不会走弯路（锯齿）或海森算不动。',
        '有约束(08–12讲)：不仅要往下走，还不能踏出可行边界（h=0, g≥0），所以处处都要平衡“目标下降”与“边界拉扯/乘子”。'
      ],
      steps: [
        '圈出能人为调节的自变量（决策变量 x）和要最小化的目标 f(x)（若求 max f，可先化为 min(-f)）。',
        '检查有无约束条件，无约束进上方【无约束赛道】，有约束进下方【有约束赛道】。',
        '若选进有约束赛道，立刻把所有“≤ b”不等式翻写成“≥ 0”的 g(x)≥0 形式再套公式。'
      ],
      triggers: ['决策变量', '目标函数', '可行域', 'min', 's.t.'],
      pitfall: '不要把环境给定常量当成决策变量；第 08/09/11/12 讲全部绑定 g(x)≥0 约定，不等式没翻号直接代公式必全错！',
      chapterHref: '优化基础_入门.html',
      children: [
        // ==================== 主干 A：无约束（第 01–07 讲） ====================
        {
          id: 'uncon',
          theme: 'uncon',
          edgeLabel: '无约束：只求 min f(x)',
          badge: '无约束赛道 · 01–07 讲',
          priority: 'high',
          title: '无约束最优化',
          question: '第二步（无约束快筛）：题目是要“证明最优性”，还是“看目标函数形状”选迭代算法？',
          why: '无约束问题先看目标 f(x) 是不是特殊形式（残差平方和 ½∑Fᵢ²），再看题干是否先划安全圈（信赖域半径 Δ），否则统一进入“先定方向再找步长”的线搜索家族。',
          coreFormula: '\\mathbf{x}_{k+1} = \\mathbf{x}_k + \\alpha_k \\mathbf{d}_k, \\quad \\mathbf{g}_k^\\top \\mathbf{d}_k < 0',
          formulas: [
            { label: '迭代总框架', tex: '\\mathbf{x}_{k+1} = \\mathbf{x}_k + \\alpha_k \\mathbf{d}_k \\quad (\\alpha_k > 0)' },
            { label: '下降方向判据', tex: '\\mathbf{g}_k^\\top \\mathbf{d}_k < 0, \\quad \\mathbf{g}_k = \\nabla f(\\mathbf{x}_k)' },
            { label: '通用停机准则', tex: '\\|\\mathbf{g}_k\\| \\le \\varepsilon \\quad (\\text{手算题算到 } \\mathbf{g}_k=0 \\text{ 即停机})' }
          ],
          diffShort: '3 条分支：01理论判凸 / 02–05线搜索(先方向后步长) / 06信赖域(先圈后步) / 07最小二乘',
          sameWithSibling: '都围绕一阶导（梯度 g）和二阶导（海森 G）来逼近极小点。',
          diffFromSibling: [
            'VS 有约束赛道：无需考虑拉格朗日乘子和越界问题，只要保证每一步 f(x) 有效下降且最终 ||g||→0 即可。'
          ],
          steps: [
            '题干问“证明凸函数 / 驻点就是全局最小” → 走【理论判别】分支。',
            '目标是“残差平方和 ½∑Fᵢ(x)²” → 直接走【非线性最小二乘】分支。',
            '题干给了可信半径 ||d||≤Δ 或柯西点 → 走【信赖域】分支。',
            '否则全部进入【线搜索迭代框架】，拆开决定“方向 d”和“步长 α”。',
            '每轮走到新点后先检查通用停机条件 ||gₖ|| ≤ ε（手算题见 gₖ=0 立刻收工）；若起点 x₀ 已有 g₀=0，直接转去判海森正定性。'
          ],
          triggers: ['无约束', '梯度', '海森', '下降方向', '线搜索', '最小二乘', '信赖域'],
          pitfall: '迭代算下一步方向时一定要用当前新点重新求梯度 g_k，切勿复用上一步旧梯度。',
          chapterHref: '优化基础_01.html',
          children: [
            // A1: 第 01 讲理论
            {
              id: 'u-theory',
              theme: 'uncon',
              edgeLabel: '问：如何证明全局最优 / 判凸？',
              badge: '第 01 讲 · 必考大题',
              priority: 'core',
              title: '凸性与全局最优性判别',
              why: '一般非凸函数驻点可能是局部极小或鞍点；只有“凸函数”才保证：找到一个梯度为零的驻点，就必定是全空间唯一的全局最小点。',
              coreFormula: '\\nabla^2 f(\\mathbf{x}) \\succeq 0 \\text{（凸）}; \\quad \\nabla f(\\mathbf{x}^*)=0 \\implies \\text{全局最小}',
              formulas: [
                { label: '二阶凸性判据', tex: 'f \\text{ 二阶可微} \\implies (f \\text{ 凸} \\iff \\nabla^2 f(\\mathbf{x}) \\succeq 0)' },
                { label: '全局最优保证', tex: '\\text{凸函数无约束：} \\nabla f(\\mathbf{x}^*)=0 \\iff \\mathbf{x}^* \\text{ 为全局极小点}' }
              ],
              diffShort: '唯一不靠迭代逼近的纯解析分支：求海森判正定/半正定 + 令梯度为零解方程',
              sameWithSibling: '同样要算一阶梯度 ∇f 和二阶海森矩阵 ∇²f。',
              diffFromSibling: [
                'VS 迭代算法(03–06讲)：这里直接解 ∇f(x)=0 拿解析闭式解，不需要从 x₀ 一步步走。',
                'VS KKT 条件(08讲)：无约束令 ∇f=0 即可；有约束必须换成拉格朗日梯度 ∇L=0 并检验乘子符号。'
              ],
              steps: [
                '算出一般表达式的一阶梯度 ∇f(x) 与对称二阶海森矩阵 G = ∇²f(x)。',
                '用主子式或特征值判别 G 正定/半正定（注意：严格正定只需顺序主子式全 >0，半正定需所有主子式 ≥0！）。',
                '令 ∇f(x)=0 解出驻点 x*，写明“由（严格）凸性知 x* 为（唯一）全局极小点”。'
              ],
              triggers: ['凸函数', '半正定', '正定', '顺序主子式', '全局最小', '驻点'],
              pitfall: '判别“半正定”不能只看顺序主子式 ≥0！反例 diag(0, -1) 顺序主子式为 0, 0 但不半正定；必须检查所有阶主子式 ≥0 或直接算特征值 ≥0。',
              chapterHref: '优化基础_01.html#practice=1'
            },
            // A2: 第 02–05 讲线搜索路线
            {
              id: 'u-ls',
              theme: 'uncon',
              edgeLabel: '先定方向 d，再算步长 α',
              badge: '第 02–05 讲 · 线搜索主线',
              priority: 'core',
              title: '线搜索迭代框架',
              question: '线搜索把每一步拆成两件事：先决定“往哪走 dₖ”，再决定“走多远 αₖ”：',
              why: '高维函数很难直接解 ∇f=0，于是改成先找一个保证下坡的方向 dₖ（gₖᵀdₖ<0），再把多维问题压缩成关于步长 α≥0 的一维极小化，依次逼近谷底。',
              coreFormula: '\\mathbf{x}_{k+1} = \\mathbf{x}_k + \\alpha_k \\mathbf{d}_k \\quad (\\mathbf{g}_k^\\top \\mathbf{d}_k < 0,\\; \\alpha_k > 0)',
              formulas: [
                { label: '迭代公式', tex: '\\mathbf{x}_{k+1} = \\mathbf{x}_k + \\alpha_k \\mathbf{d}_k' },
                { label: '一维线搜索函数', tex: '\\phi(\\alpha) = f(\\mathbf{x}_k + \\alpha \\mathbf{d}_k), \\quad \\alpha \\ge 0' }
              ],
              diffShort: '与信赖域互为对偶：线搜索“先锁方向后搜步长”；信赖域“先框半径再同定方向步长”',
              sameWithSibling: '都需要局部导数来预测函数值下降趋势。',
              diffFromSibling: [
                'VS 信赖域(06讲)：线搜索一旦方向 dₖ 选差了，步长再努力效果也差；信赖域允许在半径 Δ 内同时修正方向与步长。'
              ],
              steps: [
                '先看【怎么选方向 dₖ】：题目要求用梯度、海森、共轭、还是 BFGS/DFP 拟牛顿。',
                '再看【怎么定步长 αₖ】：二次型精确求导、无导数黄金分割、还是 Armijo 回溯。',
                '合起来更新 xₖ₊₁ = xₖ + αₖdₖ，检查停机条件 ||gₖ₊₁|| ≤ ε。'
              ],
              triggers: ['线搜索', '方向', '步长', '迭代', 'x_{k+1}'],
              pitfall: '方向向量 dₖ 在考试手算中通常不做单位化，代步长公式时直接用原矢量 dₖ 即可，避免平白增加根号计算量。',
              chapterHref: '优化基础_02.html',
              children: [
                // A2-1: 选方向 4 兄弟
                {
                  id: 'u-dir',
                  theme: 'uncon',
                  edgeLabel: '分支①：怎么选下降方向 dₖ？',
                  badge: '方向 4 兄弟 · 03–05 讲',
                  priority: 'core',
                  title: '选方向 dₖ（打补丁升级链）',
                  question: '上一代方法的死穴在哪？看题目给了哪些导数/矩阵信息：',
                  compareGroupId: 'grp-dir',
                  why: '这 5 个方向算法是一条严格的“打补丁链”：最速下降只看一阶导但走锯齿 → 牛顿用二阶海森一步直达但算逆太贵且怕不正定 → 共轭梯度不求海森只靠旧方向破锯齿 → BFGS/DFP 靠走一步的差值 (s,y) 现场拼出海森或其逆！',
                  coreFormula: '\\text{最速 }(-g) \\xrightarrow{+G} \\text{牛顿 }(-G^{-1}g) \\xrightarrow{\\text{免}G\\text{只存向量}} \\text{共轭梯度} \\xrightarrow{\\text{免}G\\text{拼矩阵}} \\text{BFGS / DFP}',
                  formulas: [
                    { label: '一阶 vs 二阶路线', tex: '\\text{一阶: } -g \\quad | \\quad \\text{二阶: } -G^{-1}g \\quad | \\quad \\text{拟二阶: } -B^{-1}g \\text{ 或 } -Hg' }
                  ],
                  diffShort: '核心区分：只给 f 求 g → 最速；求 ∇²f → 牛顿；免海森用 β → 共轭梯度；给 B₀/H₀ 和 (s,y) → 拟牛顿',
                  sameWithSibling: '都是给无约束线搜索找一条保证下坡的方向 dₖ（正定前提下皆满足 gₖᵀdₖ < 0）。',
                  diffFromSibling: [
                    '计算成本由低到高：最速下降 ≈ 共轭梯度 < 拟牛顿(BFGS/DFP) < 牛顿法。',
                    '收敛速度由慢到快：最速下降(线性慢锯齿) < 共轭梯度(二次 n 步精确) < 拟牛顿(超线性) < 牛顿法(二阶)。'
                  ],
                  steps: [
                    '看题干要求的方法名，或者看已知条件：是否要求算二阶导 G = ∇²f？',
                    '是否给出“初始对称正定阵 B₀ 或 H₀”？给了就必考拟牛顿 BFGS / DFP。',
                    '若强调“二次型不求海森矩阵也能破锯齿 / n 步收敛”，必考 FR 共轭梯度。'
                  ],
                  triggers: ['下降方向', '最速下降', '牛顿', '共轭梯度', '拟牛顿', 'BFGS', 'DFP'],
                  pitfall: '千万分清共轭梯度（只存向量、算 βₖ）和拟牛顿（更新矩阵 B 或 H）的区别；也别把 BFGS（改 B）和 DFP（改 H）分子搞反。',
                  chapterHref: '优化基础_03.html',
                  children: [
                    {
                      id: 'm-sd',
                      theme: 'uncon',
                      edgeLabel: '只用一阶导 · 最省算力',
                      badge: '第 03 讲 · 必考大题',
                      priority: 'core',
                      title: '最速下降法（梯度法）',
                      compareGroupId: 'grp-dir',
                      why: '最基础的起点算法：每步只求一阶梯度，方向直接取局部下坡最陡的负梯度 -gₖ。缺点是只看脚下不看整体谷底走向，在扁椭圆等高线上相邻两步永远垂直，走直角锯齿极慢。',
                      coreFormula: '\\mathbf{d}_k = -\\mathbf{g}_k, \\qquad \\alpha_k^{\\text{二次精确}} = \\frac{\\mathbf{g}_k^\\top \\mathbf{g}_k}{\\mathbf{g}_k^\\top G \\mathbf{g}_k}',
                      formulas: [
                        { label: '最速方向', tex: '\\mathbf{d}_k = -\\mathbf{g}_k = -\\nabla f(\\mathbf{x}_k)' },
                        { label: '二次型精确步长', tex: '\\alpha_k = \\frac{\\mathbf{g}_k^\\top \\mathbf{g}_k}{\\mathbf{g}_k^\\top G \\mathbf{g}_k}' }
                      ],
                      diffShort: '异同：唯一纯一阶无记忆方法（不要历史信息也不用二阶导），代价最低但扁山谷走锯齿',
                      sameWithSibling: '与牛顿、共轭梯度共享精确/回溯步长流程，且共轭梯度第 0 步也取 d₀ = -g₀。',
                      diffFromSibling: [
                        'VS 共轭梯度：最速下降每步都会扔掉旧方向，于是下步只能垂直于上步走锯齿；共轭梯度保留一点旧方向 βₖdₖ₋₁ 立刻走对角线。',
                        'VS 牛顿法：牛顿用海森逆矩阵 G⁻¹ 把扁椭圆“拉圆”直指中心；最速下降直接沿法线往里扎。'
                      ],
                      steps: [
                        '在当前点 xₖ 算梯度 gₖ = ∇f(xₖ)，设下降方向 dₖ = -gₖ。',
                        '按题干要求求步长 αₖ（正定二次用 (gᵀg)/(gᵀGg)，或一般函数用 Armijo 回溯）。',
                        '更新 xₖ₊₁ = xₖ - αₖgₖ，再到新点重新算 gₖ₊₁ 检验是否接近 0。'
                      ],
                      triggers: ['最速下降', '负梯度', '锯齿现象', '-g_k'],
                      pitfall: '算下一步时必须把新点 x₁ 代回 ∇f 重新求 g₁；精确搜索下 g₁ᵀg₀=0 是很好的手算自检线索！',
                      chapterHref: '优化基础_03.html#practice=1'
                    },
                    {
                      id: 'm-newton',
                      theme: 'uncon',
                      edgeLabel: '用二阶海森 · 追求最快收敛',
                      badge: '第 03 讲 · 必考大题',
                      priority: 'core',
                      title: '牛顿法（含阻尼 / 修正牛顿）',
                      compareGroupId: 'grp-dir',
                      why: '为了修补最速下降的直角锯齿，牛顿法引入二阶泰勒展开（保留曲率海森 Gₖ），一次就能把正定二次碗看透并跳到碗底；但死穴有三：算 G 贵、远点纯牛顿 α=1 可能走飞（配 Armijo 变阻尼牛顿）、G 不正定时方向可能指上山坡（加 μI 变修正牛顿）。',
                      coreFormula: 'G_k \\mathbf{d}_k = -\\mathbf{g}_k \\implies \\mathbf{x}_{k+1} = \\mathbf{x}_k + \\alpha_k \\mathbf{d}_k \\;(\\text{纯牛顿取 }\\alpha_k=1)',
                      formulas: [
                        { label: '纯牛顿步方程', tex: 'G_k \\mathbf{d}_k = -\\mathbf{g}_k, \\qquad \\mathbf{x}_{k+1} = \\mathbf{x}_k - G_k^{-1}\\mathbf{g}_k' },
                        { label: '阻尼牛顿（防迈飞）', tex: 'G_k \\mathbf{d}_k^N = -\\mathbf{g}_k, \\quad \\mathbf{x}_{k+1} = \\mathbf{x}_k + \\alpha_k \\mathbf{d}_k^N \\;(\\text{配 Armijo})' },
                        { label: '下降性充要条件', tex: 'G_k \\succ 0,\\; \\mathbf{g}_k\\ne 0 \\implies \\mathbf{g}_k^\\top \\mathbf{d}_k^N = -\\mathbf{g}_k^\\top G_k^{-1}\\mathbf{g}_k < 0' }
                      ],
                      diffShort: '异同：唯一用到真实二阶海森 Gₖ 的方法；二次函数 1 步到终点，但要求 Gₖ 正定',
                      sameWithSibling: '与拟牛顿法都用“海森逆乘负梯度”做方向，只是牛顿用真海森 G，拟牛顿用猜出来的 B/H。',
                      diffFromSibling: [
                        'VS 纯牛顿 vs 阻尼牛顿：纯牛顿固定步长 α=1，只保证极小点附近快；阻尼牛顿先算 dᴺ，再套 Armijo 回溯找安全步长 α。',
                        'VS 共轭梯度：2 维正定二次函数牛顿 1 步直达，共轭梯度最多 2 步直达且不用求海森。',
                        'VS L-M 方法(07讲)：最小二乘里省去残差二阶项用 JᵀJ 近似 G 叫高斯–牛顿，加 μI 叫 L-M，本质也是修正牛顿思想。'
                      ],
                      steps: [
                        '在 xₖ 同时求出梯度向量 gₖ 和海森方阵 Gₖ = ∇²f(xₖ)。',
                        '检查 Gₖ 是否正定；若不定（有负特征值），按修正牛顿取 Bₖ = Gₖ + μI，其中 μ 需选得大于最小特征值的相反数（μ > -λ_min(Gₖ)，手算使顺序主子式全 >0 即可）以恢复正定与下降性。',
                        '解线性方程组 Gₖdₖ = -gₖ 求出牛顿位移 dₖ（二阶矩阵直接用消元或伴随矩阵比求逆更快）。',
                        '纯牛顿直接更新 xₖ₊₁ = xₖ + dₖ；题目写明“阻尼牛顿/配 Armijo”时再从 α=1 缩半测试。'
                      ],
                      triggers: ['牛顿法', '阻尼牛顿', '修正牛顿', '海森矩阵', '二阶收敛', '一步直达'],
                      pitfall: '纯牛顿解出的 dₖ 自带完整步长，直接 xₖ + dₖ 即可；别忘了验证 Gₖ 是否正定，非正定可能解出上升方向或鞍点方向！',
                      chapterHref: '优化基础_03.html#practice=1'
                    },
                    {
                      id: 'm-cg',
                      theme: 'uncon',
                      edgeLabel: '免海森破锯齿 · 只存向量',
                      badge: '第 04 讲 · 必考大题',
                      priority: 'core',
                      title: 'FR 共轭梯度法',
                      compareGroupId: 'grp-dir',
                      why: '既想摆脱最速下降的锯齿，又不想算（更不想存）O(n²) 大小的海森矩阵！共轭梯度法把新负梯度和上一步方向按 βₖ 拼成关于 G 共轭的新方向（uᵀGv=0），对 n 维正定二次型无需算海森也能至多 n 步精准抵达谷底。',
                      coreFormula: '\\beta_k = \\frac{\\|\\mathbf{g}_{k+1}\\|^2}{\\|\\mathbf{g}_k\\|^2}, \\qquad \\mathbf{d}_{k+1} = -\\mathbf{g}_{k+1} + \\beta_k \\mathbf{d}_k',
                      formulas: [
                        { label: 'G 共轭定义', tex: '\\mathbf{u}\\ne 0,\\; \\mathbf{v}\\ne 0,\\quad \\mathbf{u}^\\top G \\mathbf{v} = 0' },
                        { label: 'FR 组合公式', tex: '\\mathbf{d}_0=-\\mathbf{g}_0; \\quad \\beta_k = \\frac{\\mathbf{g}_{k+1}^\\top\\mathbf{g}_{k+1}}{\\mathbf{g}_k^\\top\\mathbf{g}_k}, \\quad \\mathbf{d}_{k+1} = -\\mathbf{g}_{k+1} + \\beta_k \\mathbf{d}_k' }
                      ],
                      diffShort: '异同：不存任何 n×n 矩阵，只靠 1 个标量 βₖ；严格需要配合精确线搜索才能保共轭性',
                      sameWithSibling: '与拟牛顿法一样不需要求原函数二阶导，第 0 步都从负梯度出发。',
                      diffFromSibling: [
                        'VS 最速下降：只多加了一项 βₖdₖ₋₁，却立刻打破垂直锯齿，实现 n 步有限终止。',
                        'VS 拟牛顿(BFGS/DFP)：共轭梯度只存向量（省内存，极适合超大规模变量）；拟牛顿存 n×n 矩阵且每轮必须步长要求较松（Wolfe/Armijo 即可），共轭梯度对线搜索精度更挑剔。'
                      ],
                      steps: [
                        '第 0 步：算 g₀，取 d₀ = -g₀，用精确线搜索算 α₀ = -(g₀ᵀd₀)/(d₀ᵀGd₀)，得 x₁ = x₀ + α₀d₀。',
                        '第 1 步：算新梯度 g₁（可顺手检验 g₁ᵀd₀ = 0 是否成立以验算），算 FR 系数 β₀ = ||g₁||² / ||g₀||²。',
                        '合成新方向 d₁ = -g₁ + β₀d₀（可顺手自检 d₁ᵀGd₀ = 0），再算精确步长 α₁ 更新 x₂。对 2 维二次函数，g₂ 必直接归零！'
                      ],
                      triggers: ['共轭梯度', 'FR公式', 'G共轭', 'β_k', '至多n步', '不求海森'],
                      pitfall: 'FR 公式分子是【新】梯度的模方 ||gₖ₊₁||²，分母是【旧】梯度的模方 ||gₖ||²，千万别上下写反！一般非二次函数迭代满 n 步后共轭性会退化，必须【每 n 步重启一次】：令 dₖ=-gₖ（清零 β，重走负梯度）；另若已算到 g₁=0 直接停机，别硬除分母。手算可顺手验算 gₖ₊₁ᵀdₖ=0。',
                      chapterHref: '优化基础_04.html#practice=1'
                    },
                    {
                      id: 'm-bfgs',
                      theme: 'uncon',
                      edgeLabel: '免海森估曲率 · 更新近似海森 B',
                      badge: '第 05 讲 · 必考大题',
                      priority: 'core',
                      title: '拟牛顿法（BFGS）',
                      compareGroupId: 'grp-dir',
                      why: '同样为了免算真实海森，拟牛顿法走“矩阵派”路线：走完一步后用位移 sₖ 和梯度变化 yₖ 反推局部弯曲度，用对称秩-2 修正把近似海森阵 Bₖ 越修越准。BFGS 是公认数值稳定性与性能最好的拟牛顿法。',
                      coreFormula: 'B_{k+1} = B_k - \\frac{(B_k \\mathbf{s}_k)(B_k \\mathbf{s}_k)^\\top}{\\mathbf{s}_k^\\top B_k \\mathbf{s}_k} + \\frac{\\mathbf{y}_k \\mathbf{y}_k^\\top}{\\mathbf{s}_k^\\top \\mathbf{y}_k} \\quad (B_{k+1}\\mathbf{s}_k=\\mathbf{y}_k)',
                      formulas: [
                        { label: '大白话速记（令 u=Bs）', tex: '\\mathbf{u}=B\\mathbf{s} \\implies B_{\\text{新}} = B - \\frac{\\mathbf{u}\\mathbf{u}^\\top}{\\mathbf{s}^\\top\\mathbf{u}} + \\frac{\\mathbf{y}\\mathbf{y}^\\top}{\\mathbf{s}^\\top\\mathbf{y}}' },
                        { label: '位移与梯度差', tex: '\\mathbf{s}_k = \\mathbf{x}_{k+1} - \\mathbf{x}_k, \\qquad \\mathbf{y}_k = \\mathbf{g}_{k+1} - \\mathbf{g}_k' },
                        { label: 'BFGS 近似海森更新', tex: 'B_{k+1} = B_k - \\frac{(B_k \\mathbf{s}_k)(B_k \\mathbf{s}_k)^\\top}{\\mathbf{s}_k^\\top B_k \\mathbf{s}_k} + \\frac{\\mathbf{y}_k \\mathbf{y}_k^\\top}{\\mathbf{s}_k^\\top \\mathbf{y}_k}' },
                        { label: '正定遗传与求方向', tex: 'B_k\\succ 0 \\text{ 且 } \\mathbf{s}_k^\\top\\mathbf{y}_k>0 \\implies B_{k+1}\\succ 0; \\quad B_{k+1}\\mathbf{d}_{k+1}=-\\mathbf{g}_{k+1}' }
                      ],
                      diffShort: '异同：更新“近似海森 B”（B 配 s），分子是 -(Bs)(Bs)ᵀ + yyᵀ；下步需解 Bd=-g',
                      sameWithSibling: '与最速下降、共轭梯度、DFP 一样，默认取 B₀=I 起步时第 0 步方向都是负梯度 d₀ = -g₀（走完第一步拿到 s₀, y₀ 后才开始分化）；与 DFP 同源均需 sₖᵀyₖ > 0。',
                      diffFromSibling: [
                        'VS DFP：BFGS 更新海森近似 B，满足 Bs=y；DFP 更新逆海森近似 H，满足 Hy=s。记住“B配s、H配y”把两者里的 (B, s, y) 互换成 (H, y, s) 公式立刻互推！',
                        'VS 共轭梯度：BFGS 在一般非线性、非精确搜索下远比 FR 共轭梯度鲁棒。'
                      ],
                      steps: [
                        '第 0 步起步：默认取 B₀ = I，解 B₀d₀ = -g₀ 得初始方向 d₀ = -g₀（若题干另给正定阵 B₀ ≠ I 则按该 B₀ 解），沿 d₀ 线搜索走到 x₁。',
                        '算两个差向量：sₖ = xₖ₊₁ - xₖ，yₖ = gₖ₊₁ - gₖ（都是新减旧！），检查内积 sₖᵀyₖ > 0。',
                        '算列向量 u = Bₖsₖ，算两个标量分母：sₖᵀu 和 sₖᵀyₖ。',
                        '算两个外积方阵 uuᵀ（列乘行得 n×n 阵！）和 yₖyₖᵀ，按 Bₖ - uuᵀ/(sᵀu) + yyᵀ/(sᵀy) 合并。',
                        '手算强验算：立刻乘一下 Bₖ₊₁sₖ 看是否严格等于 yₖ！若算下一步方向，再解方程 Bₖ₊₁d = -gₖ₊₁。'
                      ],
                      triggers: ['BFGS', 'B_1', '近似海森', 's_k', 'y_k', 'Bs=y', '拟牛顿'],
                      pitfall: '分子是【外积矩阵】列×行，分母是【内积实数】行×列，千万别算反维度！若某步非精确搜索意外算得 sₖᵀyₖ ≤ 0，必须【跳过本次矩阵更新】（保持 Bₖ₊₁=Bₖ），严防破坏正定性！算完 B₁ 顺手乘 s₀ 看是否等于 y₀。',
                      chapterHref: '优化基础_05.html#practice=1'
                    },
                    {
                      id: 'm-dfp',
                      theme: 'uncon',
                      edgeLabel: '免海森估曲率 · 更新逆海森 H',
                      badge: '第 05 讲 · 必考大题',
                      priority: 'core',
                      title: '拟牛顿法（DFP）',
                      compareGroupId: 'grp-dir',
                      why: 'BFGS 更新完近似海森 B 后，每步还要解一次方程组 Bd=-g 才拿到方向。DFP 直接去维护和更新“海森逆矩阵的近似 Hₖ”，于是算出 Hₖ₊₁ 后只要一次矩阵乘法 d = -H g 就直接拿到下降方向！',
                      coreFormula: 'H_{k+1} = H_k - \\frac{(H_k \\mathbf{y}_k)(H_k \\mathbf{y}_k)^\\top}{\\mathbf{y}_k^\\top H_k \\mathbf{y}_k} + \\frac{\\mathbf{s}_k \\mathbf{s}_k^\\top}{\\mathbf{s}_k^\\top \\mathbf{y}_k} \\quad (H_{k+1}\\mathbf{y}_k=\\mathbf{s}_k)',
                      formulas: [
                        { label: '大白话速记（令 v=Hy）', tex: '\\mathbf{v}=H\\mathbf{y} \\implies H_{\\text{新}} = H - \\frac{\\mathbf{v}\\mathbf{v}^\\top}{\\mathbf{y}^\\top\\mathbf{v}} + \\frac{\\mathbf{s}\\mathbf{s}^\\top}{\\mathbf{s}^\\top\\mathbf{y}}' },
                        { label: 'DFP 逆海森更新', tex: 'H_{k+1} = H_k - \\frac{(H_k \\mathbf{y}_k)(H_k \\mathbf{y}_k)^\\top}{\\mathbf{y}_k^\\top H_k \\mathbf{y}_k} + \\frac{\\mathbf{s}_k \\mathbf{s}_k^\\top}{\\mathbf{s}_k^\\top \\mathbf{y}_k}' },
                        { label: '一步直取方向', tex: '\\mathbf{d}_{k+1} = -H_{k+1}\\mathbf{g}_{k+1} \\quad (\\text{需 } \\mathbf{s}_k^\\top\\mathbf{y}_k>0)' }
                      ],
                      diffShort: '异同：更新“近似逆海森 H”（H 配 y），分子是 -(Hy)(Hy)ᵀ + ssᵀ；算方向直接乘 -Hg',
                      sameWithSibling: '默认取 H₀=I 起步时第 0 步同样沿负梯度 d₀ = -H₀g₀ = -g₀ 走第一步；与 BFGS 互为严格对偶，都依赖 (sₖ, yₖ) 且正定条件均为 sₖᵀyₖ > 0。',
                      diffFromSibling: [
                        'VS BFGS：把 BFGS 里的 (B, s, y) 换成 (H, y, s) 就是 DFP！另外记住第 05 讲的 H≈G⁻¹ 与第 11 讲 QP 里的 H≈G 符号撞车！'
                      ],
                      steps: [
                        '第 0 步起步：默认取 H₀ = I，直接乘得初始方向 d₀ = -H₀g₀ = -g₀（若题干另给正定阵 H₀ ≠ I 则乘该 H₀），沿 d₀ 线搜索走到 x₁。',
                        '算 sₖ = xₖ₊₁ - xₖ 与 yₖ = gₖ₊₁ - gₖ，先检查 sₖᵀyₖ > 0。',
                        '记口诀“H 配 y”：算列向量 v = Hₖyₖ，及标量分母 yₖᵀv 与 sₖᵀyₖ。',
                        '代入 Hₖ - vvᵀ/(yᵀv) + ssᵀ/(sᵀy) 求出 Hₖ₊₁，立刻验算 Hₖ₊₁yₖ = sₖ。',
                        '求下步搜索方向只需相乘：dₖ₊₁ = -Hₖ₊₁gₖ₊₁（别丢负号！）。'
                      ],
                      triggers: ['DFP', 'H_1', '逆海森', 'Hy=s', '拟牛顿'],
                      pitfall: '第 05 讲 H 是逆海森近似（方向乘 -Hg），别与第 11 讲二次规划里的海森矩阵 H 混为一谈！分子加 ssᵀ 还是 yyᵀ 请死记“H 配 y，减 Hy 加 s”。若某步意外算得 sₖᵀyₖ ≤ 0，同样必须【跳过更新】（保持 Hₖ₊₁=Hₖ）以保正定。',
                      chapterHref: '优化基础_05.html#practice=1'
                    }
                  ]
                },
                // A2-2: 选步长 3 招
                {
                  id: 'u-step',
                  theme: 'uncon',
                  edgeLabel: '分支②：方向定好后，怎么定步长 αₖ？',
                  badge: '步长 3 招 · 第 02 讲',
                  priority: 'core',
                  title: '步长 αₖ 选择准则',
                  question: '沿着射线 φ(α)=f(xₖ+αdₖ) 前进多远停下？看题目给的条件精度：',
                  compareGroupId: 'grp-step',
                  why: '选对了下坡方向，步长迈太大可能跨过谷底反而升高，迈太小收敛太慢。考题会根据目标好不好求导、要不要严格精确，在精确闭式、黄金分割、Armijo 回溯三招中选一个。',
                  coreFormula: '\\phi(\\alpha) = f(\\mathbf{x}_k + \\alpha \\mathbf{d}_k) \\;(\\alpha \\ge 0) \\implies \\text{精确闭式} / \\text{0.618} / \\text{Armijo}',
                  formulas: [
                    { label: '一维压缩目标', tex: '\\min_{\\alpha \\ge 0} \\phi(\\alpha) = f(\\mathbf{x}_k + \\alpha \\mathbf{d}_k)' }
                  ],
                  diffShort: '核心区分：二次闭式解 → 精确线搜索；无导数区间 → 黄金分割；一般高次快速试探 → Armijo',
                  sameWithSibling: '都在已经固定好方向 dₖ 的前提下，只调节一维非负标量步长 α。',
                  diffFromSibling: [
                    'VS 信赖域(06讲)：这 3 招都是先锁死方向 d 再调 α；信赖域不预先锁死方向，直接划出半径圈 ||d||≤Δ 同时定方向和步长。'
                  ],
                  steps: [
                    '题目是正定二次函数或简单一元函数求“最优步长/精确搜索” → 用精确线搜索。',
                    '题目给闭区间 [a,b] 的单峰函数，且无法/不许求导 → 用黄金分割法。',
                    '题目给门槛 σ 和回溯缩放因子 ρ（或“从 α=1 开始减半”） → 用 Armijo 回溯。'
                  ],
                  triggers: ['步长', 'α_k', '精确线搜索', '黄金分割', 'Armijo', '回溯'],
                  pitfall: 'Armijo 缩半时右端及格线里也含 α，务必重算右端；精确步长闭式公式不要漏最前面的负号。',
                  chapterHref: '优化基础_02.html',
                  children: [
                    {
                      id: 'm-exact',
                      theme: 'uncon',
                      edgeLabel: '正定二次型 / 一维可直接求导',
                      badge: '第 02 讲 · 高频计算',
                      priority: 'high',
                      title: '精确线搜索（闭式步长）',
                      compareGroupId: 'grp-step',
                      why: '对简单解析函数（特别是期末手算最爱的正定二次型），沿着给定方向 dₖ 切开成一维抛物线 φ(α)，直接求导 φ′(α)=0 就能一口气算出精准步长，不需来回试探。',
                      coreFormula: 'f(\\mathbf{x})=\\frac{1}{2}\\mathbf{x}^\\top G\\mathbf{x}+\\mathbf{c}^\\top\\mathbf{x} \\implies \\alpha_k = -\\frac{\\mathbf{g}_k^\\top \\mathbf{d}_k}{\\mathbf{d}_k^\\top G\\mathbf{d}_k}',
                      formulas: [
                        { label: '正定二次通用闭式', tex: '\\alpha_k = -\\frac{\\mathbf{g}_k^\\top \\mathbf{d}_k}{\\mathbf{d}_k^\\top G\\mathbf{d}_k}' },
                        { label: '一维精确驻点条件', tex: '\\phi\'(\\alpha_k) = \\nabla f(\\mathbf{x}_k + \\alpha_k \\mathbf{d}_k)^\\top \\mathbf{d}_k = 0' }
                      ],
                      diffShort: '异同：唯一追求 φ′(α)=0 严格最小点的闭式公式；非二次函数通常解不出解析根',
                      sameWithSibling: '与黄金分割同属“精确找极小”目标，只是一个靠求导闭式，一个靠函数值夹逼。',
                      diffFromSibling: [
                        'VS Armijo：精确步长算一步最深，但对高次函数每次都精确求导太费；共轭梯度法必须依赖精确线搜索才能保住共轭性。'
                      ],
                      steps: [
                        '若题给显式二次函数 ½xᵀGx + cᵀx + b，先读准对称矩阵 G（注意二次项系数自带 ½！）。',
                        '分别计算标量分子 gₖᵀdₖ（负数）与分母 dₖᵀGdₖ（正数）。',
                        '套 αₖ = -(gₖᵀdₖ)/(dₖᵀGdₖ) 一秒得正步长（或者直接把 x+αd 代入 f 对 α 求导令零）。'
                      ],
                      triggers: ['精确步长', '精确线搜索', '正定二次', '闭式步长'],
                      pitfall: '闭式公式前的负号绝不能丢！检验准则：算出来的 αₖ 必须 >0，且新梯度满足 gₖ₊₁ᵀdₖ = 0。',
                      chapterHref: '优化基础_02.html#practice=1'
                    },
                    {
                      id: 'm-golden',
                      theme: 'uncon',
                      edgeLabel: '给了单峰区间 [a,b] · 不能求导',
                      badge: '第 02 讲 · 高频计算',
                      priority: 'high',
                      title: '黄金分割法（0.618 法）',
                      compareGroupId: 'grp-step',
                      why: '很多黑盒或分段函数根本求不出导数。只要知道闭区间 [a,b] 内函数单峰（先严减后严增），用黄金比例 0.382 和 0.618 插两个试探点比高度，每砍掉一边都能完美复用剩下的那一个旧点，每轮只新算 1 次函数值！',
                      coreFormula: 'p = a + 0.382(b-a), \\quad q = a + 0.618(b-a) \\quad (\\text{谁高砍谁外侧})',
                      formulas: [
                        { label: '对称双内点', tex: 'p = a + 0.382(b-a), \\qquad q = a + 0.618(b-a)' },
                        { label: '淘汰缩区规则', tex: '\\phi(p) \\le \\phi(q) \\implies \\text{新区间 } [a,q]; \\qquad \\phi(p) > \\phi(q) \\implies \\text{新区间 } [p,b]' }
                      ],
                      diffShort: '异同：全书极少见的“零导数一维搜索方法”，只比函数值高低，靠 0.618 缩短区间',
                      sameWithSibling: '同为一维搜索，用于在方向确定（或 1 维变量）的闭区间上定极小点区间。',
                      diffFromSibling: [
                        'VS 精确搜索/Armijo：另外两家都要用导数 gᵀd；黄金分割只要函数值 φ(p), φ(q)，连函数解析式都能是黑盒。'
                      ],
                      steps: [
                        '给定初始单峰区间 [a,b]，先算出 p = a + 0.382(b-a) 和 q = a + 0.618(b-a)。',
                        '分别求函数值 φ(p) 和 φ(q)（按题干迭代到指定次数或区间长度 ≤ ε）。',
                        '口诀“保留低点周围，砍掉高点外侧”：若 φ(p) ≤ φ(q) 砍右段 [q,b] 留 [a,q]，下轮复用 q_new = p；反之留 [p,b]，复用 p_new = q。'
                      ],
                      triggers: ['黄金分割', '0.618', '0.382', '单峰区间', '无导数'],
                      pitfall: '千万别把区间砍反！画个草图最稳妥：左边 p 点更矮，极小点肯定不在右边 [q,b] 里，于是大胆砍掉最右那截。',
                      chapterHref: '优化基础_02.html#practice=1'
                    },
                    {
                      id: 'm-armijo',
                      theme: 'uncon',
                      edgeLabel: '一般非线性 · 快速回溯防迈飞',
                      badge: '第 02 讲 · 必考大题',
                      priority: 'core',
                      title: 'Armijo 非精确回溯线搜索',
                      compareGroupId: 'grp-step',
                      why: '一般高次非线性函数根本算不出精确步长；但只要求 f(x+αd)<f(x) 又容易跨过谷底在两边来回震荡不收敛。Armijo 拿一条按 σ 打折后的切线当“及格线”，从 α=1 开始往回缩，只要实际下降过关就立马收手。',
                      coreFormula: 'f(\\mathbf{x}_k + \\alpha \\mathbf{d}_k) \\le f(\\mathbf{x}_k) + \\sigma \\alpha \\mathbf{g}_k^\\top \\mathbf{d}_k \\quad (\\alpha = 1,\\rho,\\rho^2,\\dots)',
                      formulas: [
                        { label: 'Armijo 充分下降判据', tex: 'f(\\mathbf{x}_k + \\alpha \\mathbf{d}_k) \\le f(\\mathbf{x}_k) + \\sigma \\alpha \\mathbf{g}_k^\\top \\mathbf{d}_k \\quad (0<\\sigma<1)' },
                        { label: '回溯试探序列', tex: '\\alpha = 1,\\; \\rho,\\; \\rho^2,\\dots \\quad (\\text{典型值 } \\rho=\\frac{1}{2},\\; \\sigma\\in(0,1))' }
                      ],
                      diffShort: '异同：工程与拟牛顿/阻尼牛顿的默认步长标配，不求 φ′=0，只求“够用就行”的充分下降',
                      sameWithSibling: '与精确线搜索一样需要当前点斜率 gₖᵀdₖ < 0。',
                      diffFromSibling: [
                        'VS 精确线搜索：精确寻找谷底太耗时且阻尼牛顿本不需要精确解；Armijo 通常 1~3 次回溯就够。'
                      ],
                      steps: [
                        '先算出固定基准值 f(xₖ) 和负的初始方向斜率 gₖᵀdₖ（每轮都用它，不用重算）。',
                        '令 α=1：左端算真实新值 f(xₖ+αdₖ)，右端算及格线 f(xₖ)+σα(gₖᵀdₖ)。',
                        '若 左 ≤ 右 则通过停下输出当前 α；否则令 α ← ρα（如减半）再算新的一对左右端。'
                      ],
                      triggers: ['Armijo', '充分下降', '回溯', 'σ', 'ρ', '步长减半'],
                      pitfall: '最高频算错：每次 α 缩小之后，右端及格线 f(xₖ)+σαgₖᵀdₖ 里的 α 也在变，千万别拿 α=1 算出的及格线去比较 α=0.5 的结果！',
                      chapterHref: '优化基础_02.html#practice=1'
                    }
                  ]
                }
              ]
            },
            // A3: 第 06 讲信赖域
            {
              id: 'u-tr',
              theme: 'uncon',
              edgeLabel: '海森不正定 / 先划可信圈 ||d|| ≤ Δ',
              badge: '第 06 讲 · 高频计算',
              priority: 'high',
              title: '信赖域方法（Trust Region）',
              compareGroupId: 'grp-step',
              why: '线搜索必须假定 Bₖ 正定先定死方向，遇到非正定（鞍点附近、开口向下）牛顿步直接失效；信赖域把次序反过来：承认二阶泰勒模型只在一个半径 Δₖ 圈里靠谱，直接解闭球 ||d||≤Δₖ 上的极小，无论 Bₖ 正不正定必定有解，再用真实与预测比值 r 动态缩放圆圈！',
              coreFormula: '\\min_{\\|\\mathbf{d}\\|\\le\\Delta_k} q_k(\\mathbf{d})=\\mathbf{g}_k^\\top\\mathbf{d}+\\frac{1}{2}\\mathbf{d}^\\top B_k\\mathbf{d}, \\qquad r_k=\\frac{f(\\mathbf{x}_k)-f(\\mathbf{x}_k+\\mathbf{d}_k)}{q_k(0)-q_k(\\mathbf{d}_k)}',
              formulas: [
                { label: '信赖域子问题', tex: '\\min_{\\mathbf{d}} q_k(\\mathbf{d}) = \\mathbf{g}_k^\\top \\mathbf{d} + \\frac{1}{2}\\mathbf{d}^\\top B_k \\mathbf{d} \\quad \\text{s.t.} \\; \\|\\mathbf{d}\\| \\le \\Delta_k' },
                { label: '模型准度比值 r', tex: 'r_k = \\frac{\\Delta f_k}{\\Delta q_k} = \\frac{f(\\mathbf{x}_k) - f(\\mathbf{x}_k+\\mathbf{d}_k)}{q_k(0) - q_k(\\mathbf{d}_k)}' },
                { label: '柯西点（负梯度兜底步）', tex: '\\mathbf{d}_k^C = -t_k \\mathbf{g}_k, \\quad t_k = \\begin{cases} \\frac{\\Delta_k}{\\|\\mathbf{g}_k\\|}, & \\mathbf{g}_k^\\top B_k\\mathbf{g}_k \\le 0 \\\\ \\min\\left(\\frac{\\|\\mathbf{g}_k\\|^2}{\\mathbf{g}_k^\\top B_k\\mathbf{g}_k}, \\frac{\\Delta_k}{\\|\\mathbf{g}_k\\|}\\right), & \\mathbf{g}_k^\\top B_k\\mathbf{g}_k > 0 \\end{cases}' }
              ],
              diffShort: '异同：不是先定方向再搜步长，而是“先划圈 ||d||≤Δ 同时定方向与步长”；完全不怕 Bₖ 不正定',
              sameWithSibling: '都基于当前点二阶局部近似模型 q(d)，且柯西点是把信赖域锁到负梯度射线上的简化解。',
              diffFromSibling: [
                'VS 阻尼牛顿(03讲)：阻尼牛顿遇 Bₖ 不正定会哑火；信赖域靠球域约束照样求解，并用比值 r 决定接收还是原地缩圈。',
                'VS L-M 方法(07讲)：L-M 加上 μI 本质上等价于带球形约束的隐式信赖域。'
              ],
              steps: [
                '若求精准子问题：先无约束解 Bd=-g，若 ||d||≤Δ 直接取它；若超界或 B 非正定，解必在球边界 ||d||=Δ 上。',
                '若考“柯西点”：设 d=-tg 代入 q(d)，由 ||-tg||≤Δ 得上限 Δ/||g||，与抛物线对称轴比取小值。',
                '算比值 r = Δf / Δq（旧减新！）：① 若 r ≤ η（常取 η=0 或 0.1）则拒绝步长留原地 xₖ₊₁=xₖ 并缩圈；若 η < r < 0.25 接受新点但仍缩圈；② 若 0.25 ≤ r ≤ 0.75（或 r > 0.75 但未触边界 ||d|| < Δ）则接受新点且半径不变 Δₖ₊₁=Δₖ；③ 仅当 r > 0.75 且走满边界 ||d||=Δ 时才接受并扩圈（如 Δₖ₊₁=2Δₖ）。'
              ],
              triggers: ['信赖域', '半径 Δ', '柯西点', 'Cauchy', '比值 r', '扩大缩小半径'],
              pitfall: '求比值 r 时分子分母全部都是【旧值减新值】；更新新点坐标是 xₖ + d（d 本身就是位移不是坐标！）；算柯西点上限别忘了除以 ||g||。',
              chapterHref: '优化基础_06.html#practice=1'
            },
            // A4: 第 07 讲最小二乘
            {
              id: 'u-nls',
              theme: 'uncon',
              edgeLabel: '目标为残差平方和 ½∑Fᵢ(x)²',
              badge: '第 07 讲 · 模型拟合专属',
              priority: 'high',
              title: '非线性最小二乘',
              question: '残差向量 F(x) 与雅可比 J(x) 都好求，但系数阵 JᵀJ 会不会奇异/走飞？',
              compareGroupId: 'grp-nls',
              why: '数据拟合问题目标长成 ½||F(x)||²，求一次导精确等于 JᵀF，求二次导是 JᵀJ + ∑Fᵢ∇²Fᵢ。只要利用这个特殊平方和结构，不用算任何二阶偏导也能把海森拼出大头 JᵀJ！',
              coreFormula: 'f(\\mathbf{x})=\\frac{1}{2}F(\\mathbf{x})^\\top F(\\mathbf{x}) \\implies \\nabla f=J^\\top F,\\; \\nabla^2 f\\approx J^\\top J',
              formulas: [
                { label: '目标与精准梯度/海森', tex: '\\nabla f = J^\\top F, \\qquad \\nabla^2 f = J^\\top J + \\sum_{i=1}^m F_i(\\mathbf{x})\\nabla^2 F_i(\\mathbf{x})' }
              ],
              diffShort: '专属结构快车道：只要看清目标有 ½∑Fᵢ² 平方和结构，禁止傻傻当作普通一般函数去算复杂二阶导',
              sameWithSibling: '均丢弃耗时的残差二阶导项 ∑Fᵢ∇²Fᵢ，仅靠一阶雅可比 J 构造近似牛顿方程。',
              diffFromSibling: [
                '高斯–牛顿直接解 (JᵀJ)d = -JᵀF（要求 J 列满秩且残差较小）；',
                'L-M 多加一项对角阻尼 (JᵀJ + μI)d = -JᵀF（保绝对正定可逆且防大步走飞）。'
              ],
              steps: [
                '把所有残差项列成列向量 F(x)，对各未知参数求一阶偏导写出 m×n 雅可比矩阵 J(x)。',
                '算出半正定矩阵 JᵀJ 和负梯度右端项 -JᵀF。',
                '题目要直接算/JᵀJ 正定可逆 → 高斯–牛顿；题目给了阻尼系数 μ>0 或 JᵀJ 奇异 → L-M 方法。'
              ],
              triggers: ['最小二乘', '残差平方和', '雅可比', 'Jacobian', 'J^T J', '拟合'],
              pitfall: '雅可比矩阵 J 的行数是样本/残差条数 m，列数是待求参数个数 n；算梯度时一定是 JᵀF（别忘了转置）。',
              chapterHref: '优化基础_07.html',
              children: [
                {
                  id: 'm-gn',
                  theme: 'uncon',
                  edgeLabel: 'JᵀJ 可逆且残差不大',
                  badge: '第 07 讲 · 高频计算',
                  priority: 'high',
                  title: '高斯–牛顿法（Gauss–Newton）',
                  compareGroupId: 'grp-nls',
                  why: '精确算 ∑Fᵢ∇²Fᵢ 代价太大，且拟合接近真实值时残差 Fᵢ→0。高斯–牛顿干脆把 ∑Fᵢ∇²Fᵢ 直接扔掉，等价于先把残差线性化成 F+Jd 再解最小二乘，免算一切二阶导又能实现近二阶收敛！',
                  coreFormula: '(J_k^\\top J_k)\\mathbf{d}_k = -J_k^\\top F(\\mathbf{x}_k)',
                  formulas: [
                    { label: '高斯–牛顿正规方程', tex: '(J_k^\\top J_k)\\mathbf{d}_k = -J_k^\\top F(\\mathbf{x}_k)' },
                    { label: '线性化残差本质', tex: '\\min_{\\mathbf{d}} \\frac{1}{2}\\|F(\\mathbf{x}_k)+J_k\\mathbf{d}\\|^2' }
                  ],
                  diffShort: '异同：高斯–牛顿 = 对残差做一阶泰勒展开；死穴是 JᵀJ 可能奇异（无解）或步子迈大失效',
                  sameWithSibling: '与 L-M 共用同一份 JᵀJ 与 -JᵀF 计算，L-M 取 μ=0 时即退回高斯–牛顿。',
                  diffFromSibling: [
                    'VS 牛顿法：牛顿用真海森 JᵀJ + ∑Fᵢ∇²Fᵢ；高斯–牛顿省掉求和二阶项。',
                    'VS L-M：当残差很大或列相关导致 JᵀJ 奇异病态时，高斯–牛顿会报错，必须靠 L-M 救场。'
                  ],
                  steps: [
                    '在 xₖ 算残差列向量 Fₖ 和雅可比矩阵 Jₖ。',
                    '计算 JₖᵀJₖ 与右端项 -JₖᵀFₖ。',
                    '解线性方程组 (JₖᵀJₖ)dₖ = -JₖᵀFₖ，更新 xₖ₊₁ = xₖ + dₖ（若大步失效配合步长 α）。'
                  ],
                  triggers: ['高斯牛顿', 'Gauss-Newton', '正规方程', 'J^T J d = -J^T F'],
                  pitfall: '遇到 JᵀJ 行列式为 0（列不满秩）时千万别硬求逆，说明高斯–牛顿失效必须切 L-M！',
                  chapterHref: '优化基础_07.html#practice=1'
                },
                {
                  id: 'm-lm',
                  theme: 'uncon',
                  edgeLabel: 'JᵀJ 奇异病态 / 给了阻尼 μ',
                  badge: '第 07 讲 · 高频计算',
                  priority: 'high',
                  title: 'Levenberg–Marquardt (L-M)',
                  compareGroupId: 'grp-nls',
                  why: '为了根治高斯–牛顿中 JᵀJ 可能奇异或步长炸飞的两大毛病，L-M 在左侧系数阵对角线上强行加正数阻尼 μₖI：半正定矩阵加正对角立刻变成严格正定可逆！且调大 μ 会同时把步长缩短并转向保守的负梯度方向。',
                  coreFormula: '(J_k^\\top J_k + \\mu_k I)\\mathbf{d}_k = -J_k^\\top F(\\mathbf{x}_k) \\quad (\\mu_k > 0)',
                  formulas: [
                    { label: 'L-M 迭代方程', tex: '(J_k^\\top J_k + \\mu_k I)\\mathbf{d}_k = -J_k^\\top F(\\mathbf{x}_k), \\quad \\mu_k > 0' },
                    { label: '加正则惩罚来源', tex: '\\min_{\\mathbf{d}} \\frac{1}{2}\\|F_k+J_k\\mathbf{d}\\|^2 + \\frac{1}{2}\\mu_k\\|\\mathbf{d}\\|^2' },
                    { label: '双极限桥梁特性', tex: '\\mu\\to 0 \\Rightarrow \\text{高斯–牛顿}; \\quad \\mu\\to\\infty \\Rightarrow \\mathbf{d}\\approx -\\frac{1}{\\mu}\\mathbf{g}\\;(\\text{短负梯度})' }
                  ],
                  diffShort: '异同：左侧加了 μI，右侧 -JᵀF 完全不变；把高斯–牛顿和最速下降用参数 μ 无缝焊成一体',
                  sameWithSibling: '依然只需要一阶雅可比 J，不用算残差二阶导。',
                  diffFromSibling: [
                    'VS 高斯–牛顿：高斯–牛顿只有一种步子；L-M 永远正定可解，而且能动态调整 μ 类似信赖域效果。'
                  ],
                  steps: [
                    '照旧算出 JₖᵀJₖ 和右端项 -JₖᵀFₖ。',
                    '仅把左侧方阵 JₖᵀJₖ 的主对角线每个元素加上题目给定的 μₖ（非对角元与右端项不动！）。',
                    '解正定方程组求出 dₖ，更新 xₖ₊₁ = xₖ + dₖ。'
                  ],
                  triggers: ['L-M', 'Levenberg', 'Marquardt', '阻尼项', 'μI'],
                  pitfall: 'μI 只加在左侧系数矩阵主对角线上，千万别加到右端向量 -JᵀF 里！注意这里的 μ 是阻尼，不同于内点障碍权重或拉格朗日等式乘子。',
                  chapterHref: '优化基础_07.html#practice=1'
                }
              ]
            }
          ]
        },

        // ==================== 主干 B：有约束（第 08–12 讲） ====================
        {
          id: 'con',
          theme: 'con',
          edgeLabel: '有约束：h(x)=0 或 g(x)≥0',
          badge: '有约束赛道 · 08–12 讲',
          priority: 'core',
          title: '有约束最优化',
          question: '第二步（有约束快筛）：题目是要“直接解最优解/判最优性/求下界”，还是“用数值算法迭代”？',
          why: '有约束优化的核心矛盾是“既想让目标下降，又不能撞破约束围墙”。考题通常分成两截：能解析推导的必考第 08 讲 KKT 与对偶；要求走算法迭代的，则看约束和目标是不是二次/线性来在罚函数(09)、可行方向(10)、QP/SQP(11–12)间抉择。',
          coreFormula: '\\min f(\\mathbf{x}) \\quad \\text{s.t.} \\; h_i(\\mathbf{x})=0,\\; g_j(\\mathbf{x})\\ge 0 \\;(\\text{先统一成 }\\ge 0)',
          formulas: [
            { label: '标准约束写法', tex: 'L(\\mathbf{x},\\boldsymbol{\\lambda},\\boldsymbol{\\mu}) = f(\\mathbf{x}) - \\sum_j \\lambda_j g_j(\\mathbf{x}) - \\sum_i \\mu_i h_i(\\mathbf{x})' }
          ],
          diffShort: '4 大分支：08解析理论(KKT/对偶) / 09塞进目标变无约束 / 10贴墙可行域走 / 11-12二次线性与非线性拉直',
          sameWithSibling: '底层灵魂都是“约束法向量拉住目标负梯度”的平衡力学（拉格朗日乘子）。',
          diffFromSibling: [
            '解析求闭式解 → 只用第 08 讲；',
            '迭代算法看形状：一般非线性塞目标 → 09 讲；线性约束贴墙走 → 10 讲；二次目标线性约束 → 11 讲；全是非线性还想快速求解 → 12 讲 SQP。'
          ],
          steps: [
            '第一秒：把所有 ≤ 号的不等式两边同乘 -1 翻写成 g(x) ≥ 0！',
            '第二秒：看清题目要解析求最优解/证明，还是要按某个迭代算法算一两步。',
            '解析直接去【最优性理论与对偶】；算法迭代按“目标+约束形状”向下分支。'
          ],
          triggers: ['约束', 's.t.', 'KKT', '拉格朗日', '罚函数', '投影', 'QP', 'SQP'],
          pitfall: '最高频翻车点：没把 x≤2 翻写成 2-x≥0 就直接写 L=f-λg，造成整道大题乘子正负号全错！',
          chapterHref: '优化基础_08.html',
          children: [
            // B1: 第 08 讲最优性理论与对偶
            {
              id: 'c-theory',
              theme: 'con',
              edgeLabel: '直接求最优解 / 判最优性 / 求下界',
              badge: '第 08 讲 · 试卷第一大题',
              priority: 'core',
              title: '最优性条件与拉格朗日对偶',
              question: '只有等式、含不等式、还是要给原问题最优值找可靠下界？',
              compareGroupId: 'grp-kkt',
              why: '只要题目能直接列出方程解出最优解 x*（期末最常考、分值最高），或者问某个点是不是最优点、原问题最优值下界是多少，全部属于第 08 讲的纯解析理论武器库！',
              coreFormula: '\\nabla f = \\sum \\lambda_j \\nabla g_j + \\sum \\mu_i \\nabla h_i \\quad (\\lambda_j\\ge 0,\\; \\lambda_j g_j=0)',
              formulas: [
                { label: '统一拉格朗日函数', tex: 'L(\\mathbf{x}, \\boldsymbol{\\lambda}, \\boldsymbol{\\mu}) = f(\\mathbf{x}) - \\sum_j \\lambda_j g_j(\\mathbf{x}) - \\sum_i \\mu_i h_i(\\mathbf{x})' }
              ],
              diffShort: '区分 3 招：全等式 → 拉格朗日；含不等式 → KKT（四条核对）；求下界/原问题太难 → 对偶',
              sameWithSibling: '三者全部共用同一条课件标准拉格朗日函数定义 L = f - λg - μh。',
              diffFromSibling: [
                '等式乘子符号任意，不等式乘子必非负（λ≥0）；',
                'KKT 是在原变量空间直接列方程；对偶是先消去 x 变到乘子 λ 的空间求下界 d*≤p*。'
              ],
              steps: [
                '先检查约束里只有等式 h(x)=0，还是带有不等式 g(x)≥0。',
                '如果是直接找最优点 x* 或验证某个给定候选点 → 等式乘子法 / KKT 条件。',
                '如果是问构造对偶函数 q(λ)、求最优值下界或证强对偶 → 拉格朗日对偶。'
              ],
              triggers: ['最优解', '最优性条件', 'KKT', '乘子', '对偶', '下界'],
              pitfall: '区分清楚：等式约束的乘子可正可负可零；不等式 g(x)≥0 的乘子必须 λ≥0。',
              chapterHref: '优化基础_08.html',
              children: [
                {
                  id: 'm-lagrange',
                  theme: 'con',
                  edgeLabel: '只有等式约束 h(x)=0',
                  badge: '第 08 讲 · 必考大题',
                  priority: 'core',
                  title: '等式拉格朗日乘子法',
                  compareGroupId: 'grp-kkt',
                  why: '在光滑曲面 h(x)=0 上不能随便动，只能沿着切平面（∇hᵀd=0）挪动。什么时候切平面上再也降不动？就是目标梯度 ∇f 没有任何切向分量——完全跟法向量 ∇h 共线时（比例系数就是 λ）！',
                  coreFormula: 'L(\\mathbf{x},\\boldsymbol{\\lambda}) = f(\\mathbf{x}) - \\sum_i \\lambda_i h_i(\\mathbf{x}), \\quad \\nabla_x L=0,\\; h_i(\\mathbf{x})=0',
                  formulas: [
                    { label: '一阶必要条件', tex: '\\nabla f(\\mathbf{x}^*) = \\sum_{i=1}^m \\lambda_i \\nabla h_i(\\mathbf{x}^*), \\qquad h_i(\\mathbf{x}^*)=0' }
                  ],
                  diffShort: '异同：最简洁的有约束条件，没有不等式也就不需要 λ≥0 和互补松弛，乘子 λ 可正可负',
                  sameWithSibling: '同样利用梯度共线把约束融进驻点方程 ∇_x L = 0。',
                  diffFromSibling: [
                    'VS 不等式 KKT：等式约束双向锁死，所以乘子 λ 没有符号限制！千万别画蛇添足强加 λ≥0。'
                  ],
                  steps: [
                    '写出拉格朗日函数 L(x,λ) = f(x) - ∑ λᵢhᵢ(x)。',
                    '对所有 xⱼ 求偏导令 0（∂L/∂xⱼ = 0），与原等式 hᵢ(x)=0 联立解出 (x*, λ*)。',
                    '若有多组解，分别代回 f 比较大小或检验二阶切平面正定性/目标凸性。'
                  ],
                  triggers: ['等式约束', '拉格朗日乘子', 'h(x)=0', '切平面'],
                  pitfall: '再强调一次：等式约束的乘子 λ 可以算出负数！不要因为算出 λ=-2 就误以为无解把正解删掉。',
                  chapterHref: '优化基础_08.html#practice=1'
                },
                {
                  id: 'm-kkt',
                  theme: 'con',
                  edgeLabel: '含有不等式 g(x)≥0 · 期末必考',
                  badge: '第 08 讲 · 全卷最高分值',
                  priority: 'core',
                  title: 'KKT 最优性条件',
                  compareGroupId: 'grp-kkt',
                  why: '把可行域边界 g(x)≥0 看成一堵墙，允许往里面走（∇g 方向安全），不能往墙外穿。最优点想要稳稳停在边界，下坡力 -∇f 必须正好抵在墙外（即 ∇f = λ∇g 且拉扯系数 λ≥0），如果根本没挨着墙（g>0），墙拉不住你（λ=0）——这就是互补松弛 λg=0！',
                  coreFormula: '\\nabla_x L=0,\\quad g_j(\\mathbf{x})\\ge 0,\\; h_i=0,\\quad \\lambda_j\\ge 0,\\quad \\lambda_j g_j(\\mathbf{x})=0',
                  formulas: [
                    { label: '课件标准拉格朗日', tex: 'L(\\mathbf{x},\\boldsymbol{\\lambda},\\boldsymbol{\\mu}) = f(\\mathbf{x}) - \\sum_j \\lambda_j g_j(\\mathbf{x}) - \\sum_i \\mu_i h_i(\\mathbf{x})' },
                    { label: 'KKT 四条核对清单', tex: '①\\;\\nabla_x L=0 \\quad ②\\;g_j\\ge 0, h_i=0 \\quad ③\\;\\lambda_j\\ge 0 \\quad ④\\;\\lambda_j g_j=0' }
                  ],
                  diffShort: '异同：等式乘子的全面升级版——新增“单向推力 λ≥0”与“贴墙或离墙二选一 λg=0”两条',
                  sameWithSibling: '若所有不等式都碰巧取等号变成有效边界，计算过程就退化成等式拉格朗日，但最后仍要回头查 λ≥0。',
                  diffFromSibling: [
                    'VS 等式拉格朗日：多出互补松弛 λg=0（逼你按边界起不起作用分类讨论）和乘子非负 λ≥0（筛除伪解）。',
                    'VS 对偶：在凸规划下，求解 KKT 点直接同时拿到原最优解 x* 与对偶最优解 λ*。'
                  ],
                  steps: [
                    '全题第一笔：把题目所有不等式改写成 gⱼ(x) ≥ 0 形式，写出 L = f - ∑λⱼgⱼ - ∑μᵢhᵢ。',
                    '列出完整的 4 条 KKT 条件（驻点、原始可行、乘子非负、互补松弛）。',
                    '按各不等式“是内部宽松（λⱼ=0）还是贴死边界（gⱼ=0）”分 2ᵐ 种分支逐一解方程。',
                    '用原始约束 gⱼ≥0 和乘子非负 λⱼ≥0 淘汰伪解；如果是凸规划（f 凸, g 凹, h 仿射），声明“KKT 点即全局最小点”。'
                  ],
                  triggers: ['KKT', '互补松弛', '不等式约束', '凸规划', '全局最优', '乘子非负'],
                  pitfall: '死刑级错误：题干写了 g(x)≤0 没翻号就直接写 L=f-λg！牢记本课三件套死锁：【g≥0】+【L=f-λg】+【λ≥0】。另有两个概念红线：① 因约定 g(x)≥0，凸规划要求 f 凸、g 【凹】（不是 g 凸！如 3-x₁²-x₂² ≥ 0 才围出凸域）、h 仿射；② KKT 作为必要条件隐含有效约束梯度线性无关（LICQ 约束规范）。',
                  chapterHref: '优化基础_08.html#practice=1'
                },
                {
                  id: 'm-dual',
                  theme: 'con',
                  edgeLabel: '求最优值下界 / 证强对偶',
                  badge: '第 08 讲 · 高频大题',
                  priority: 'high',
                  title: '拉格朗日对偶（Dual）',
                  compareGroupId: 'grp-kkt',
                  why: '原问题太复杂或非凸解不动时，把约束按非负乘子 λ≥0 扣减到目标里去求整个空间无约束下确界 q(λ)=infₓ L(x,λ)。因为可行点处 λᵀg≥0，故 q(λ)≤f(x) 永远提供原问题最优值 p* 的铁杆下界（弱对偶）；把下界拉到最高 max q(λ) 若正好碰上某个可行解的值，瞬间宣布“强对偶找到真全局最优”！',
                  coreFormula: 'q(\\boldsymbol{\\lambda}) = \\inf_{\\mathbf{x}} L(\\mathbf{x}, \\boldsymbol{\\lambda}) \\le p^* \\implies d^* = \\max_{\\boldsymbol{\\lambda} \\ge 0} q(\\boldsymbol{\\lambda}) \\le p^*',
                  formulas: [
                    { label: '对偶函数构造', tex: 'q(\\boldsymbol{\\lambda},\\boldsymbol{\\mu}) = \\inf_{\\mathbf{x}\\in\\mathbb{R}^n} L(\\mathbf{x},\\boldsymbol{\\lambda},\\boldsymbol{\\mu}) \\quad (\\boldsymbol{\\lambda}\\ge 0)' },
                    { label: '弱对偶与强对偶', tex: 'd^* = \\max_{\\boldsymbol{\\lambda}\\ge 0} q(\\boldsymbol{\\lambda}) \\le p^* \\quad (\\text{对偶间隙 } p^*-d^*\\ge 0)' }
                  ],
                  diffShort: '异同：先把 x 当无约束变量全空间消掉，转到对偶变量 λ 空间求最大下界，天然永远是凹最大化问题',
                  sameWithSibling: '与 KKT 共用同一拉格朗日函数 L(x, λ)。',
                  diffFromSibling: [
                    'VS KKT：即使原问题非凸、KKT 无法直接给出全局保证，对偶下界 q(λ) ≤ p* 永远无条件成立（弱对偶永远正确！）。'
                  ],
                  steps: [
                    '写出 L(x,λ)=f(x)-λg(x)，固定 λ≥0 当参数，对【无约束全空间 x】求极小（令 ∇_x L=0 解出 x(λ)）。',
                    '注记会使 L 关于 x 无下界（-∞）的 λ 范围并剔除出有效定义域，将 x(λ) 代回得显式 q(λ)。',
                    '求解对偶问题 max q(λ) s.t. λ≥0（和隐含域约束）得最高下界 d*；若恰好等于某可行解原目标值，则证出强对偶 p*=d*。'
                  ],
                  triggers: ['对偶函数', 'q(λ)', '弱对偶', '强对偶', '对偶问题', '下界', 'p*'],
                  pitfall: '算 inf_x L(x,λ) 时是对全体实数空间 x 取下确界，不要还带着原约束 g(x)≥0 去求！如果含一次项 kx 且 k≠0，那下确界就是 -∞ 必须令 k=0。',
                  chapterHref: '优化基础_08.html#practice=1'
                }
              ]
            },
            // B2: 第 09 讲罚函数家族
            {
              id: 'c-pen',
              theme: 'con',
              edgeLabel: '算法①：把约束塞进目标，强行变无约束',
              badge: '第 09 讲 · 化约束为无约束',
              priority: 'high',
              title: '罚函数与乘子法家族',
              question: '不允许中间步骤越界，还是想解决外罚函数系数趋无穷导致的病态矩阵？',
              compareGroupId: 'grp-pen',
              why: '不想用复杂的约束处理代码？那就把违约代价直接加进目标函数，把一题变成一串大家最熟悉的“无约束优化”来连续求解！按违约是在外罚、内堵还是拉格朗日混合，分成 3 个互补的兄弟方法。',
              coreFormula: '\\text{外罚 } (r\\to\\infty) \\quad \\longrightarrow \\quad \\text{内点 } (\\mu\\to 0^+) \\quad \\longrightarrow \\quad \\text{乘子法 } (\\sigma \\text{ 有限更新 }\\lambda)',
              formulas: [
                { label: '核心转换思想', tex: '\\min_{\\text{无约束}} \\Phi_k(\\mathbf{x}) \\implies \\mathbf{x}_k \\to \\mathbf{x}^*' }
              ],
              diffShort: '区分 3 兄弟：外罚从外部逼近(等式不等式通吃) / 内点从内部逼近(只能纯不等式) / 乘子法靠更新 λ 免去 r→∞',
              sameWithSibling: '每一步内层都调用无约束优化（如求梯度令 0、牛顿、BFGS）求解一个带参数的无约束问题。',
              diffFromSibling: [
                '可行域内/外区别：外罚从不可行域外逼近；内点死守 g>0 严格可行域内部；乘子法靠有限 σ 也能精准落回约束面。'
              ],
              steps: [
                '题目要求从可行域【外】逼近或带等式+不等式罚因子 r→∞ → 外罚函数法。',
                '题目要求全程留在【严格可行域 g>0 内】、给 -μ ln g(x) 与 μ→0⁺ → 内点障碍法。',
                '题目给了有限惩罚 σ 和乘子更新式 λ⁺=λ-σh(x⁺) → 增广拉格朗日乘子法。'
              ],
              triggers: ['罚函数', '外罚', '内点法', '障碍函数', '增广拉格朗日', '乘子法', 'r→∞', 'μ→0+'],
              pitfall: '不要把外罚函数里的 [min(0, g)]² 错写成 g²（可行点也会被罚款），也不要把内点法的 -μ ln g 用到等式约束上。',
              chapterHref: '优化基础_09.html',
              children: [
                {
                  id: 'm-extpen',
                  theme: 'con',
                  edgeLabel: '等式/不等式通吃 · 允许从外部逼近',
                  badge: '第 09 讲 · 高频计算',
                  priority: 'high',
                  title: '外罚函数法',
                  compareGroupId: 'grp-pen',
                  why: '最直观的罚款机制：只要敢违约（h≠0 或 g<0），就在目标后面重重加上 r 乘以违约量的平方；不违约时罚项为 0。随着罚系数 r→+∞，想省钱的点不得不一点点被赶回约束边界上。',
                  coreFormula: 'P_r(\\mathbf{x}) = f(\\mathbf{x}) + r\\left(\\sum_i h_i(\\mathbf{x})^2 + \\sum_j [\\min(0, g_j(\\mathbf{x}))]^2\\right) \\quad (r\\to+\\infty)',
                  formulas: [
                    { label: '标准外罚函数', tex: 'P_r(\\mathbf{x}) = f(\\mathbf{x}) + r\\left(\\sum_i h_i(\\mathbf{x})^2 + \\sum_j [\\min(0, g_j(\\mathbf{x}))]^2\\right)' },
                    { label: '逼近规律', tex: 'r_k \\to +\\infty \\implies \\mathbf{x}(r_k) \\to \\mathbf{x}^* \\;(\\text{常从可行域外逼近})' }
                  ],
                  diffShort: '异同：等式不等式都能塞进去；缺点是过程点全非法（在域外），且 r 太大时海森严重病态难解',
                  sameWithSibling: '与内点、乘子法同属“化约束为一系列无约束子问题”。',
                  diffFromSibling: [
                    'VS 内点障碍法：外罚从边界外侧走，适合对过程不合法不敏感、或必须处理等式约束的情形；内点绝不能处理等式。',
                    'VS 乘子法：外罚不调一次项，非要 r→∞ 才能到边界；乘子法用 λ 把斜率拉对，有限 σ 就够。'
                  ],
                  steps: [
                    '构造 Pᵣ(x)：等式写 h(x)²，不等式 g(x)≥0 一定写成 [min(0, g(x))]²（即 g<0 时罚 g²，g≥0 时记 0）。',
                    '把 r 当正常数求 ∇Pᵣ(x)=0（需检验分段位置到底在 g<0 还是 g≥0），解出关于 r 的解析表达 x(r)。',
                    '令 r→+∞ 取极限，验证 lim x(r) = x*。'
                  ],
                  triggers: ['外罚函数', 'P_r', 'r→∞', '[min(0,g)]^2', '外部逼近'],
                  pitfall: '不等式 g(x)≥0 绝不能直接加 r·g(x)²！当 g(x)>0（完全合规定）时，罚项必须是 0，不然点会被逼死贴在边界上！',
                  chapterHref: '优化基础_09.html#practice=1'
                },
                {
                  id: 'm-barrier',
                  theme: 'con',
                  edgeLabel: '纯不等式 · 绝不能越界半步',
                  badge: '第 09 讲 · 高频计算',
                  priority: 'high',
                  title: '内点对数障碍法',
                  compareGroupId: 'grp-pen',
                  why: '工程控制/结构设计中，跑出可行域可能会让机器散架（中间点必须全程合法）。于是反过来只在严格内部 g>0 游走，在墙根筑一堵趋向无穷高的对数墙 -μ ln g(x)，随着权重 μ→0⁺ 让点安全地从里面贴向最优点。',
                  coreFormula: 'B_\\mu(\\mathbf{x}) = f(\\mathbf{x}) - \\mu \\sum_j \\ln g_j(\\mathbf{x}) \\quad (g_j(\\mathbf{x})>0,\\; \\mu\\to 0^+)',
                  formulas: [
                    { label: '对数障碍函数', tex: 'B_\\mu(\\mathbf{x}) = f(\\mathbf{x}) - \\mu \\sum_j \\ln g_j(\\mathbf{x}) \\quad (g_j(\\mathbf{x})>0,\\; \\mu>0)' },
                    { label: '倒数障碍变体', tex: 'B_\\mu(\\mathbf{x}) = f(\\mathbf{x}) + \\mu \\sum_j \\frac{1}{g_j(\\mathbf{x})} \\quad (\\mu\\to 0^+)' }
                  ],
                  diffShort: '异同：全程从可行域【严格内部】逼近，权重是 μ 降向 0⁺（和外罚相反）；死穴是绝不能解等式约束',
                  sameWithSibling: '都要解一串带参数的无约束问题，最后靠参数极限收敛到边界。',
                  diffFromSibling: [
                    'VS 外罚：外罚参数 r 往无穷【变大】，在外面；内点参数 μ 往 0⁺【变小】，在里面。'
                  ],
                  steps: [
                    '先确认所有约束都是不等式且存在严格内点 g(x)>0（若有等式则直接排除内点法）。',
                    '写出对数障碍函数 B_μ(x) = f(x) - μ ∑ ln gⱼ(x)（注意前面的减号！）。',
                    '求 ∇B_μ(x)=0 得多个代数根时，一定要舍去落在可行域外（g≤0）的根，保留满足 g(x)>0 的根 x(μ)。',
                    '令 μ→0⁺ 取极限验证收敛至最优点 x*（还能顺便看出 μ/gⱼ(x(μ)) 收敛到最优拉格朗日乘子 λ*！）。'
                  ],
                  triggers: ['内点法', '障碍法', '-μ ln g', 'μ→0+', '严格内部', '对数障碍'],
                  pitfall: '障碍项前面是【减号】 -μ ln g(x)（因为 0<g<1 时 ln g<0，负负得正才是高门槛）！用求根公式解出的根必须检验 g(x)>0 才合法。',
                  chapterHref: '优化基础_09.html#practice=1'
                },
                {
                  id: 'm-alm',
                  theme: 'con',
                  edgeLabel: '有限罚因子 · 消除 r→∞ 病态',
                  badge: '第 09 讲 · 高频计算',
                  priority: 'high',
                  title: '增广拉格朗日乘子法',
                  compareGroupId: 'grp-pen',
                  why: '外罚函数想要误差归零非得把 r 推向无穷大，这会让无约束子问题海森阵特征值比值爆炸、极其难算。乘子法直接把“拉格朗日一次项 -λh”和“二次罚项 ½σh²”焊在一起：不用把 σ 拉到无穷大，每轮只靠固定中等的 σ 算出 xₖ₊₁，再按偏差更新乘子 λₖ₊₁ 就能精确收敛！',
                  coreFormula: '\\Psi(\\mathbf{x},\\lambda)=f(\\mathbf{x})-\\lambda h(\\mathbf{x})+\\frac{\\sigma}{2}h(\\mathbf{x})^2, \\qquad \\lambda_{k+1}=\\lambda_k - \\sigma h(\\mathbf{x}_{k+1})',
                  formulas: [
                    { label: '等式增广拉格朗日', tex: '\\Psi(\\mathbf{x}, \\lambda) = f(\\mathbf{x}) - \\lambda h(\\mathbf{x}) + \\frac{\\sigma}{2}h(\\mathbf{x})^2' },
                    { label: '乘子迭代更新式', tex: '\\lambda_{k+1} = \\lambda_k - \\sigma h(\\mathbf{x}_{k+1})' }
                  ],
                  diffShort: '异同：兼具“拉格朗日”和“二次罚”优点；不需要 σ→∞ 就能在有限步或超线性地精确收敛',
                  sameWithSibling: '每轮也是固定参数求一个无约束函数 Ψ 的极小值。',
                  diffFromSibling: [
                    'VS 外罚：外罚只有二次项，想归零必须 r→∞；增广拉格朗日多了一条 -λh 项把偏置拉正，从而 σ 取常数 2、10 就够了。'
                  ],
                  steps: [
                    '第 0 步起步：若题未指定初值，默认常取 λ₀ = 0（此时第 1 轮恰好等价于罚因子 r=σ/2 的外罚函数）及有限正数 σ。',
                    '固定当前乘子 λₖ 和给定有限正数 σ，对无约束函数 Ψ(x, λₖ) 求梯度令零算出本轮极小点 xₖ₊₁。',
                    '将 xₖ₊₁ 代回约束算出当前偏差 h(xₖ₊₁)。',
                    '套乘子更新公式 λₖ₊₁ = λₖ - σ h(xₖ₊₁) 得到新乘子；若某轮偏差 |h(xₖ₊₁)| 缩得不够快，可适当调大 σ 再进入下一轮。'
                  ],
                  triggers: ['增广拉格朗日', '乘子法', 'Ψ(x,λ)', 'λ_{k+1}', '避免病态', '有限罚因子'],
                  pitfall: '两个减号务必严格配对：既然课件定义 Ψ = f - λh + ½σh²，更新公式就必须是 λ⁺ = λ - σh(x⁺)（不可写加号）！',
                  chapterHref: '优化基础_09.html#practice=1'
                }
              ]
            },
            // B3: 第 10 讲可行方向家族
            {
              id: 'c-feas',
              theme: 'con',
              edgeLabel: '算法②：线性约束 · 全程贴墙在可行域内走',
              badge: '第 10 讲 · 线性约束贴墙走',
              priority: 'high',
              title: '可行方向法家族',
              question: '在直线/平面边界里怎么走不出界又能下坡？选几何投影还是代数消元？',
              compareGroupId: 'grp-feas',
              why: '针对约束全是线性等式 Ax=b 或线性不等式 aᵀx≥b 的问题，没必要绕弯路去写罚函数。第 10 讲的办法全是“立足当前合法点，找一个既不踏出墙外又能往下滑的合法方向，迈到对面碰壁为止”。',
              coreFormula: '\\mathbf{a}_j^\\top \\mathbf{d} \\ge 0 \\;(\\text{保可行}) \\quad \\text{且} \\quad \\nabla f(\\mathbf{x})^\\top \\mathbf{d} < 0 \\;(\\text{保下降})',
              formulas: [
                { label: '可行与下降两准则', tex: '\\mathbf{a}_j^\\top\\mathbf{d}\\ge 0 \\;(\\text{对有效边界}), \\qquad \\nabla f^\\top\\mathbf{d}<0' }
              ],
              diffShort: '区分 3 招：求可行方向与最大步长 → Zoutendijk；把 -∇f 投影到切平面 → 梯度投影；借等式消元减维 → 简约梯度',
              sameWithSibling: '全程不跨出可行域半步，所有中间迭代点天然都是 100% 合法可行解。',
              diffFromSibling: [
                '梯度投影保留全部 n 个坐标，用投影矩阵 P 把撞墙分量扣掉；简约梯度直接把等式消成更少维度的自由变量。'
              ],
              steps: [
                '题目问检验可行下降方向 / 算沿方向不撞对面墙的最大步长 → Zoutendijk 可行方向法。',
                '题目要把负梯度 -∇f 正交投影到约束线/面 → 梯度投影法。',
                '题目拆分成基变量与自由变量、对等式消元做链式求导 → 简约梯度法。'
              ],
              triggers: ['可行方向', '有效约束', 'Zoutendijk', '梯度投影', '投影矩阵', '简约梯度', '基变量'],
              pitfall: '别搞错：对线性等式 Ax=b 必须严格 A d = 0 才不会破环等式；对不等式 aᵀx≥b 在有效边界上只需 aᵀd ≥ 0（往里缩也行）。',
              chapterHref: '优化基础_10.html',
              children: [
                {
                  id: 'm-zout',
                  theme: 'con',
                  edgeLabel: '线性不等式：同时满足不穿墙+能下坡',
                  badge: '第 10 讲 · 概念与判别',
                  priority: 'concept',
                  title: 'Zoutendijk 可行方向法',
                  compareGroupId: 'grp-feas',
                  why: '点站在可行域边界上时，只剩几条当前恰好取等号的“有效约束”能拦住它。非有效约束（离开还有富余距离）只要步子不大就不会撞，因此只需找满足所有有效约束 aᵀd≥0 且能让目标下降 ∇fᵀd<0 的方向 d。',
                  coreFormula: '\\mathbf{a}_j^\\top\\mathbf{d}\\ge 0 \\;(\\forall j\\in\\mathcal{I}_k), \\qquad \\nabla f(\\mathbf{x}_k)^\\top\\mathbf{d}<0',
                  formulas: [
                    { label: '双赢方向集合', tex: '\\mathbf{a}_j^\\top\\mathbf{d}\\ge 0 \\;(\\text{对}\\;\\mathbf{a}_j^\\top\\mathbf{x}_k=b_j), \\quad \\nabla f(\\mathbf{x}_k)^\\top\\mathbf{d}<0' }
                  ],
                  diffShort: '异同：给出了“什么叫可行下降方向”的最根本判别不等式；找不到这种方向时就正好等价于到达 KKT 点！',
                  sameWithSibling: '同样要算沿方向 d 前进而不撞穿其它非有效墙面的最大容许步长 α_max。',
                  diffFromSibling: [
                    'VS 梯度投影：Zoutendijk 是一般可行下降条件的理论描述（常配合线性规划找 d）；梯度投影明确给出了正交投影矩阵 P 算式。'
                  ],
                  steps: [
                    '将当前点 xₖ 代入所有约束，挑出恰好取等号的“有效约束”索引集。',
                    '列出各有效约束的切向/向内要求 aⱼᵀd ≥ 0 以及下降条件 ∇f(xₖ)ᵀd < 0。',
                    '若有可行下降方向 d，再分别计算不撞破对面其余非有效边界的最大步长上限 α_max。'
                  ],
                  triggers: ['Zoutendijk', '有效约束', '可行下降方向', 'α_max'],
                  pitfall: '如果在有效边界交点处不存在同时满足两组的方向 d，说明已无路可降（由 Farkas 引理，该点已满足 KKT 条件！）。',
                  chapterHref: '优化基础_10.html'
                },
                {
                  id: 'm-proj',
                  theme: 'con',
                  edgeLabel: '把负梯度正交投到约束平面',
                  badge: '第 10 讲 · 高频计算',
                  priority: 'high',
                  title: '梯度投影法（Rosen）',
                  compareGroupId: 'grp-feas',
                  why: '无约束最爱沿 -∇f 走，但一走就撞墙怎么办？几何直觉极强的一招：把自由矢量 -∇f 垂直投影到有效等式子空间 Ax=0 上！正交投影矩阵 P 自动删掉撞墙分量，留下的 d = P(-∇f) 就是沿墙面能跑最快的速度方向。',
                  coreFormula: '\\mathbf{d} = P(-\\nabla f), \\qquad P = I - A^\\top (A A^\\top)^{-1} A',
                  formulas: [
                    { label: '子空间投影矩阵', tex: '\\mathbf{d} = P(-\\nabla f), \\qquad P = I - A^\\top(AA^\\top)^{-1}A' },
                    { label: '2D 沿切向量 u 速算', tex: '\\mathbf{d} = \\frac{(-\\nabla f)^\\top \\mathbf{u}}{\\mathbf{u}^\\top \\mathbf{u}} \\mathbf{u} \\quad (\\mathbf{a}^\\top \\mathbf{u}=0)' }
                  ],
                  diffShort: '异同：保留全部变量维数，纯粹用正交投影矩阵 P 把负梯度敲平在有效面上',
                  sameWithSibling: '与简约梯度都是为了在约束切平面内取下降方向，只是梯度投影正交保欧氏距离。',
                  diffFromSibling: [
                    'VS 简约梯度：梯度投影算子是等距正交投影，需算 (AAᵀ)⁻¹；简约梯度则是选一部分基变量直接消元降维。'
                  ],
                  steps: [
                    '写出所有当前有效约束的法向量行拼成矩阵 A（若只有 1 条直线约束 aᵀx=b，可先直接找切方向 u 满足 aᵀu=0）。',
                    '计算无约束负梯度 v = -∇f(xₖ)。',
                    '用矩阵公式 d = [I - Aᵀ(AAᵀ)⁻¹A]v 或单向量投影 [(vᵀu)/(uᵀu)]u 算出 d，检验 A d = 0！',
                    '若恰好算得 d = 0，说明 -∇f 垂直于约束平面（已到稳态或需算乘子看是否松开不等式边）。'
                  ],
                  triggers: ['梯度投影', '投影矩阵 P', '正交投影', 'I - A^T(AA^T)^{-1}A'],
                  pitfall: '单条平面 ax=b 时不用硬套大矩阵求逆，直接用向量投影 v - [(aᵀv)/(aᵀa)]a 或投影到切向量 u 一秒出结果；切记算完必须验算 Ad=0！',
                  chapterHref: '优化基础_10.html#practice=1'
                },
                {
                  id: 'm-rg',
                  theme: 'con',
                  edgeLabel: '借等式消元把变量减少到 n-m 维',
                  badge: '第 10 讲 · 概念与消元',
                  priority: 'concept',
                  title: '简约梯度法（Reduced Gradient）',
                  compareGroupId: 'grp-feas',
                  why: '如有 n 个变量和 m 个独立等式约束，真正能自由拍板的独立变量其实只有 n-m 个！简约梯度法干脆把变量拆成“受制于等式的基变量 x_B”和“自由非基变量 x_N”，借隐函数链式求导算出只关于自由变量的简约梯度，把问题真正降维成无约束下降。',
                  coreFormula: 'x+y=b \\implies \\varphi(x)=f(x, b-x), \\quad \\varphi\'(x)=\\frac{\\partial f}{\\partial x}-\\frac{\\partial f}{\\partial y}',
                  formulas: [
                    { label: '链式消元简约梯度', tex: '\\mathbf{r} = \\nabla_N f - N^\\top (B^{-\\top}\\nabla_B f)' }
                  ],
                  diffShort: '异同：用代数消元减维成 n-m 维自由变量求梯度；而梯度投影还在原 n 维空间做投影',
                  sameWithSibling: '都要满足每步更新不偏离等式约束面。',
                  diffFromSibling: [
                    'VS 梯度投影：简约梯度需要挑一组列满秩基阵 B 做变量分割（思路承接线性规划单纯形法），若变量带上下界还要翻译成对自由变量的约束。'
                  ],
                  steps: [
                    '把向量分成线性独立的基变量 x_B（数量等于等式数 m）与自由变量 x_N（数量 n-m）。',
                    '小维数直接代换消元写成只含 x_N 的目标；一般维数用链式法则公式算简约梯度 r。',
                    '沿 -r 方向更新自由变量 x_N，再由等式解回同步修正基变量 x_B（注意别越过各自非负/上下界！）。'
                  ],
                  triggers: ['简约梯度', '基变量', '自由变量', '消元', '链式求导'],
                  pitfall: '被消掉的基变量如果原来还有 x_B ≥ 0 等限制，千万别在步长太大时把它修成了负数！',
                  chapterHref: '优化基础_10.html#practice=1'
                }
              ]
            },
            // B4: 第 11–12 讲 QP 与 SQP
            {
              id: 'c-qpsqp',
              theme: 'con',
              edgeLabel: '算法③：二次模型穿透约束（QP → SQP）',
              badge: '第 11–12 讲 · 压轴核心大题',
              priority: 'core',
              title: '二次规划 QP 与序列二次规划 SQP',
              question: '目标与约束的“弯曲程度”属于哪一档？',
              compareGroupId: 'grp-qpsqp',
              why: '如果目标是二次函数、约束是直线/平面，这就叫二次规划（QP），能直接变成解线性方程组或有限步有效集法精准算完！而如果是任意弯曲的非线性目标+弯曲非线性约束，现代最强算法 SQP 的绝招就是：每走一步就把弯约束一阶泰勒拉直，当场拼成一个标准 QP 子问题解出步子！',
              coreFormula: '\\text{QP (直约束) } \\min \\frac{1}{2}\\mathbf{x}^\\top H\\mathbf{x}+\\mathbf{c}^\\top\\mathbf{x} \\quad \\xrightarrow{\\text{每步把弯约束拉直}} \\quad \\text{SQP (弯约束)}',
              formulas: [
                { label: 'QP 标准型', tex: '\\min \\frac{1}{2}\\mathbf{x}^\\top H\\mathbf{x} + \\mathbf{c}^\\top\\mathbf{x} \\quad \\text{s.t.} \\; A\\mathbf{x}=\\mathbf{b} \\;(\\text{或 } \\ge)' }
              ],
              diffShort: '递进关系：等式 QP（一次线性方程组直接出解） → 不等式 QP（有效集切换工作集） → 一般非线性（SQP 每步解一个 QP）',
              sameWithSibling: '底层求解器都是解 KKT 线性分块系统或工作集等式 QP。',
              diffFromSibling: [
                'QP 的海森 H 与约束系数全固定，等式一步求解、有效集有限步必停；SQP 是对原弯曲问题外层循环，每一步都要靠拉直约束和价值函数线搜索逼近真解。'
              ],
              steps: [
                '先看题目目标是不是纯二次型、约束是不是纯一次线性（是 → 11 讲 QP；非 → 12 讲 SQP）。',
                '如果是 QP：只有等式 → KKT 线性方程组或零空间法；带不等式 → 有效集法。',
                '如果是一般非线性优化按 SQP 做 → 拉直所有约束+二阶目标构造 QP 子问题，解出位移 d，再用 L₁ 价值函数检验步长。'
              ],
              triggers: ['二次规划', 'QP', '零空间', '有效集', '工作集', 'SQP', 'L1价值函数'],
              pitfall: '第 11 讲开始海森矩阵用字母 H 表示（不是第 05 讲的逆海森！），而且注意 ½xᵀHx 里自带的 ½ 因子（x²+2y² 的 H 对角是 2, 4 而不是 1, 2）！',
              chapterHref: '优化基础_11.html',
              children: [
                {
                  id: 'm-eqp',
                  theme: 'con',
                  edgeLabel: '二次目标 + 全是线性等式 Ax=b',
                  badge: '第 11 讲 · 必考大题',
                  priority: 'core',
                  title: '等式二次规划（KKT 矩阵 / 零空间法）',
                  compareGroupId: 'grp-qpsqp',
                  why: '二次型求一次导刚好变线性，线性等式约束求导是常数，因此它的 KKT 一阶条件拼在一起天生就是一个标准线性方程组！用高斯消元一次解完 (x*, λ*)，根本不需要迭代！也可以用零空间参数化 x=x₀+Zz 消掉等式直接变成无约束二次型。',
                  coreFormula: '\\begin{bmatrix} H & -A^\\top \\\\ A & 0 \\end{bmatrix} \\begin{bmatrix} \\mathbf{x} \\\\ \\boldsymbol{\\lambda} \\end{bmatrix} = \\begin{bmatrix} -\\mathbf{c} \\\\ \\mathbf{b} \\end{bmatrix} \\qquad \\text{或} \\quad \\mathbf{x}=\\mathbf{x}_0+Z\\mathbf{z}\\,(AZ=0)',
                  formulas: [
                    { label: 'KKT 联立线性方程组', tex: '\\begin{bmatrix} H & -A^\\top \\\\ A & 0 \\end{bmatrix} \\begin{bmatrix} \\mathbf{x} \\\\ \\boldsymbol{\\lambda} \\end{bmatrix} = \\begin{bmatrix} -\\mathbf{c} \\\\ \\mathbf{b} \\end{bmatrix}' },
                    { label: '零空间降维法', tex: '\\mathbf{x} = \\mathbf{x}_0 + Z\\mathbf{z}, \\quad (A\\mathbf{x}_0=\\mathbf{b},\\; AZ=0)' }
                  ],
                  diffShort: '异同：全书唯二不靠迭代就能“一口气精准算完”的线性代数闭式题，同时能当有效集法每一步的内层子引擎',
                  sameWithSibling: '是有效集法每轮固定工作集后直接调用的核心一步（只是有效集把未知数换成位移 d，右端成 0）。',
                  diffFromSibling: [
                    'VS 有效集法：全等式没有 λ≥0 的纠结，一次联立求解即完工；有效集要不断把负乘子踢掉、把撞墙边加上。',
                    'KKT 矩阵法直接顺便算出了乘子 λ*（有效集非常需要它）；零空间法直接拿到解 x* 不直接算乘子。'
                  ],
                  steps: [
                    '把目标函数对照 ½xᵀHx + cᵀx 精准读出对称阵 H（用二阶偏导填最安全！）与列向量 c。',
                    '若用 KKT 方程组法：直接写出 Hx - Aᵀλ = -c 与 Ax = b 联立消元一次解出 x* 和 λ*。',
                    '若题明确要求“零空间法”：先挑一个满足 Ax₀=b 的特解 x₀，求 Az=0 基础解系得 Z，把 x=x₀+Zz 代入原目标对 z 求导令零。'
                  ],
                  triggers: ['等式QP', 'KKT系统', '零空间', 'AZ=0', 'Ax=b'],
                  pitfall: '从 f=x²+xy+2y² 读 H 时千万记牢对角元是二阶偏导（H₁₁=2, H₂₂=4），交叉项 xy 的系数除以 1 即 H₁₂=H₂₁=1（因为 2·½·H₁₂xy=H₁₂xy）！',
                  chapterHref: '优化基础_11.html#practice=1'
                },
                {
                  id: 'm-active',
                  theme: 'con',
                  edgeLabel: '二次目标 + 线性不等式 aᵀx ≥ b',
                  badge: '第 11 讲 · 必考大题',
                  priority: 'core',
                  title: '不等式 QP：有效集法（Active Set）',
                  compareGroupId: 'grp-qpsqp',
                  why: '不等式二次规划痛点在于“一开始根本不知道最优点会贴着哪几条边界墙”。有效集法边走边猜：先把当前踩住的边放进工作集 Wₖ 暂时当成等式，调用等式 QP 求一步位移 dₖ；如果已经卡住走不动（dₖ=0），就算一下这些边的乘子——拉正的留着，出现负数说明某条边其实不该拦着我们，立刻踢出它重算；如果走得动但半路撞到新墙，就停在墙根把新墙拉入工作集！',
                  coreFormula: '\\min \\frac{1}{2}\\mathbf{d}^\\top H\\mathbf{d}+\\mathbf{g}_k^\\top\\mathbf{d} \\;(\\mathbf{a}_i^\\top\\mathbf{d}=0,i\\in\\mathcal{W}_k); \\quad \\alpha_k=\\min\\left(1,\\min_{\\mathbf{a}_j^\\top\\mathbf{d}_k<0}\\frac{b_j-\\mathbf{a}_j^\\top\\mathbf{x}_k}{\\mathbf{a}_j^\\top\\mathbf{d}_k}\\right)',
                  formulas: [
                    { label: '当前工作集等式 QP', tex: '\\min \\frac{1}{2}\\mathbf{d}^\\top H\\mathbf{d} + \\mathbf{g}_k^\\top\\mathbf{d} \\quad \\text{s.t.} \\; \\mathbf{a}_i^\\top\\mathbf{d}=0 \\;(i\\in\\mathcal{W}_k)' },
                    { label: '撞墙截断步长', tex: '\\alpha_k = \\min\\left(1, \\; \\min_{j\\notin\\mathcal{W}_k,\\; \\mathbf{a}_j^\\top\\mathbf{d}_k<0} \\frac{b_j-\\mathbf{a}_j^\\top\\mathbf{x}_k}{\\mathbf{a}_j^\\top\\mathbf{d}_k}\\right)' }
                  ],
                  diffShort: '异同：有限步必得精确解！靠工作集切换把“不等式 QP”拆解成一连串极简单的“等式 QP”',
                  sameWithSibling: '每轮内层解 dₖ 时就是在解一个小型等式 QP 的 KKT 方程组。',
                  diffFromSibling: [
                    'VS 内点法(09讲)：有效集沿着多面体边界棱线一步步走，每一步都是精确等式切换；内点在内部靠惩罚项滑向边界。',
                    'VS SQP(12讲)：有效集法常直接被 SQP 拿来求解每一步产生的线性化 QP 子问题。'
                  ],
                  steps: [
                    '把不等式统一写为 aᵢᵀx ≥ bᵢ；必须从【合法可行点 x₀】出发，初始工作集 W₀ 只能挑当前恰好取等号的有效约束（若题含原始等式约束，等式永久锁死在工作集里，无论乘子正负绝不踢出！）。',
                    '在 xₖ 算梯度 gₖ = Hxₖ + c，解当前工作集上的等式 QP 算出位移 dₖ。',
                    '若 dₖ = 0：算工作集各边乘子 λᵢ（令 ∇f(xₖ) = Hxₖ + c = ∑λᵢaᵢ 求解）。全 ≥ 0 则满足 KKT 圆满收工；若有不等式边 λⱼ < 0，踢出最负的那条边留原地重算。',
                    '若 dₖ ≠ 0：算最大允许步长 αₖ ≤ 1 更新 xₖ₊₁ = xₖ + αₖdₖ；若因撞到工作集外某新约束使 αₖ < 1，就把那个撞到的“拦路约束”加入工作集进入下轮！'
                  ],
                  triggers: ['有效集', '工作集', 'Active Set', '负乘子', '踢出', '拦路约束', '步长 α_k'],
                  pitfall: '算乘子时请再三核对约束不等式是不是已经统一写成 aᵀx ≥ b！在此标准下，乘子 λ < 0 才说明那条边在阻挡我们去更好位置（可以剔除）；记反方向会永远兜圈踢错边！',
                  chapterHref: '优化基础_11.html#practice=1'
                },
                {
                  id: 'm-sqp',
                  theme: 'con',
                  edgeLabel: '非线性目标 + 弯曲非线性约束',
                  badge: '第 12 讲 · 压轴王牌算法',
                  priority: 'core',
                  title: '序列二次规划（SQP）',
                  compareGroupId: 'grp-qpsqp',
                  why: '遇到目标和约束全是弯弯曲曲的一般非线性优化，怎么拿最高收敛速度？SQP 在每一步同时干两件事：① 用当前点拉格朗日海森近似 Bₖ 当二次项构建二次目标；② 把所有弯曲的等式/不等式约束在当前点做一阶泰勒拉直——拼成一个标准 QP 子问题解出搜索方向 dₖ！再用 L₁ 价值函数权衡成本与违约来决定步长 αₖ。',
                  coreFormula: '\\min_{\\mathbf{d}} \\nabla f_k^\\top\\mathbf{d}+\\frac{1}{2}\\mathbf{d}^\\top B_k\\mathbf{d} \\quad \\text{s.t.} \\; \\begin{cases} h_i(\\mathbf{x}_k)+\\nabla h_i(\\mathbf{x}_k)^\\top\\mathbf{d}=0 \\\\ g_j(\\mathbf{x}_k)+\\nabla g_j(\\mathbf{x}_k)^\\top\\mathbf{d}\\ge 0 \\end{cases}',
                  formulas: [
                    { label: 'SQP 的 QP 子问题', tex: '\\min_{\\mathbf{d}} \\nabla f(\\mathbf{x}_k)^\\top\\mathbf{d} + \\frac{1}{2}\\mathbf{d}^\\top B_k\\mathbf{d} \\quad \\text{s.t.} \\; h_k+\\nabla h_k^\\top\\mathbf{d}=0,\\; g_k+\\nabla g_k^\\top\\mathbf{d}\\ge 0' },
                    { label: 'L₁ 精确价值函数', tex: '\\phi_1(\\mathbf{x}) = f(\\mathbf{x}) + w\\left(\\sum_i |h_i(\\mathbf{x})| + \\sum_j \\max(0, -g_j(\\mathbf{x}))\\right)' }
                  ],
                  diffShort: '异同：把牛顿-拉格朗日线性化思想泛化到带不等式；求解对象是位移增量 d（不是 x）',
                  sameWithSibling: '牛顿–拉格朗日法是 SQP 在全等式情形的特例（约束线性化拉直），SQP 内层每次都在解一个第 11 讲的 QP。',
                  diffFromSibling: [
                    'VS 罚函数(09讲)：罚函数把约束硬塞进目标做无约束慢搜；SQP 直接把约束一阶近似当刚性条件解 QP，迭代极快。',
                    'VS QP(11讲)：QP 约束原本就是直的，算完就真满足；SQP 约束是弯的，沿切线走一步可能微弱偏离弯曲线，所以必须用 L₁ 价值函数检查步长是否整体变好。'
                  ],
                  steps: [
                    '起步特点：与可行方向/有效集不同，SQP 允许从【不可行点 x₀】（h(x₀)≠0）直接出发，且默认初始拉格朗日海森近似常取 B₀ = I（后续可按 BFGS 更新）。',
                    '在当前点 xₖ 算出目标梯度 ∇f(xₖ)、各约束函数值 h(xₖ), g(xₖ) 与约束梯度 ∇h(xₖ), ∇g(xₖ)。',
                    '用一阶泰勒拉直约束（千万保留常数项 h(xₖ) 和 g(xₖ)！），配合给定的曲率阵 Bₖ（如 B₀=I）写出关于位移 d 的 QP 子问题。',
                    '用第 11 讲方式解出位移 dₖ，若直接更新则得 xₖ₊₁ = xₖ + dₖ。',
                    '若题给出权重 w（理论上需满足 w > max|λᵢ*|）让你用 L₁ 价值函数检验步长好坏：分别算试探点的 φ₁(x) = f(x) + w·总违约，对比是否低于起点 φ₁(xₖ)。'
                  ],
                  triggers: ['SQP', '序列二次规划', '约束拉直', '牛顿拉格朗日', 'QP子问题', 'L1价值函数', 'φ_1'],
                  pitfall: '三大易错红线：① 拉直约束 h(xₖ) + ∇hᵀd = 0 时绝不能丢掉常数项 h(xₖ)；② QP 解出来的未知数是【位移 d】，记得加上原坐标 xₖ；③ 算 L₁ 价值函数时，等式违约取【绝对值 |h|】，不等式已满足 (g≥0) 时违约计为 0！',
                  chapterHref: '优化基础_12.html#practice=1'
                }
              ]
            }
          ]
        }
      ]
    },

    // ==================== 同组方法异同对比矩阵 ====================
    compareGroups: {
      'grp-dir': {
        title: '无约束选方向 5 种方法异同对比（第 03–05 讲）',
        subtitle: '一句话理解演化：只用一阶慢锯齿 → 拿真海森一步直达 → 不求海森只借旧方向 → 不求海森现场猜矩阵',
        headers: ['方法', '用到了什么信息', '方向方程 / 公式', '优点（为什么选它）', '死穴 / 前提限制'],
        rows: [
          ['最速下降法', '仅一阶梯度 gₖ', 'dₖ = -gₖ', '算力最省、每步只需梯度', '扁椭圆等高线走直角锯齿，线性收敛极慢'],
          ['牛顿法 / 阻尼牛顿', '一阶 gₖ + 二阶真海森 Gₖ', 'Gₖ dₖ = -gₖ', '二阶收敛极快，正定二次 1 步到终点', '算海森+求逆昂贵；需 Gₖ≻0，远点须配 Armijo 阻尼'],
          ['FR 共轭梯度法', '一阶 gₖ + 旧方向 dₖ₋₁', 'βₖ = ||gₖ₊₁||² / ||gₖ||²\ndₖ₊₁ = -gₖ₊₁ + βₖdₖ', '不存矩阵 O(n) 内存，正定二次至多 n 步精准收敛', '对步长精度挑剔（依赖精确线搜索），非二次需定期重启'],
          ['拟牛顿 BFGS', 'gₖ + 历史位移 (s, y) 拼阵 B', 'Bₖ₊₁sₖ = yₖ\n解 Bₖ₊₁d = -gₖ₊₁', '免二阶导达超线性收敛，工程默认数值最稳', '需存 n×n 阵，须满足 sₖᵀyₖ > 0 保正定，仍需解一次 Bd=-g'],
          ['拟牛顿 DFP', 'gₖ + 历史位移 (s, y) 拼逆阵 H', 'Hₖ₊₁yₖ = sₖ\n直接算 d = -Hₖ₊₁gₖ₊₁', '直接更新逆海森 H，连方程也不用解，乘一次即得方向', '同样需 sₖᵀyₖ > 0；数值抗扰略逊于 BFGS']
        ]
      },
      'grp-step': {
        title: '步长控制与信赖域对比（第 02 & 06 讲）',
        subtitle: '前三种都是“先定方向再搜步长”，只有信赖域反过来“先划可信圆圈再同时定方向和步长”',
        headers: ['策略', '适用题型 / 信号', '核心式 / 判定', '为什么用它 / 与旁家差异'],
        rows: [
          ['精确线搜索', '简单解析多项式，尤其是正定二次型', 'αₖ = -(gₖᵀdₖ) / (dₖᵀGdₖ)', '闭式解一步命中一维最小值，共轭梯度必须配它'],
          ['黄金分割法', '给单峰闭区间 [a,b] 且无导数/黑盒函数', '取 p=a+0.382(b-a), q=a+0.618(b-a)', '不需任何导数信息，比高度砍高点外侧，每轮只新算 1 次值'],
          ['Armijo 回溯', '一般高次非线性函数，给阈值 σ 与缩半率 ρ', 'f(x+αd) ≤ f(x) + σα gᵀd（从 α=1 缩半）', '不追求严格极小，快速防止走飞，阻尼牛顿与拟牛顿好搭档'],
          ['信赖域方法', '海森 Bₖ 不一定正定，或题干给定半径 Δ 和比值 r', 'min q(d) s.t. ||d||≤Δ；算比值 r=Δf/Δq', 'Bₖ 不正定也能在有界闭球求解；r<0.25 缩圈，r>0.75 且撞边扩圈']
        ]
      },
      'grp-nls': {
        title: '非线性最小二乘双雄对比（第 07 讲）',
        subtitle: '目标只要写成 ½∑Fᵢ(x)²，就利用雅可比 J 省去求二阶偏导之和 ∑Fᵢ∇²Fᵢ',
        headers: ['方法', '方程形式', '前提要求', '考场怎么切换'],
        rows: [
          ['高斯–牛顿法', '(JₖᵀJₖ) dₖ = -JₖᵀFₖ', 'Jₖ 列满秩（JᵀJ 正定可逆）且残差不大', '最简单省事的平方和专用牛顿，但遇到奇异或大步不降即失效'],
          ['L-M 方法', '(JₖᵀJₖ + μₖI) dₖ = -JₖᵀFₖ (μₖ>0)', '无条件正定可逆（只要 μₖ > 0）', '加了阻尼 μI 后永不奇异；μ→0 回高斯–牛顿，μ→∞ 变短步最速下降']
        ]
      },
      'grp-kkt': {
        title: '第 08 讲有约束解析理论 3 招对比',
        subtitle: '严守课件符号绑定：不等式统一化为 g(x)≥0，拉格朗日写 L = f - λg - μh，不等式乘子 λ≥0',
        headers: ['方法', '适用约束', '乘子符号规则', '什么时候选它'],
        rows: [
          ['等式拉格朗日', '只有等式 hᵢ(x) = 0', 'μᵢ 任意实数（可正可负）', '曲面切线梯度共线，联立 ∂L/∂x=0 与 h=0 直接解'],
          ['KKT 条件', '含不等式 gⱼ(x)≥0（可兼有等式）', '不等式 λⱼ ≥ 0 且互补松弛 λⱼgⱼ=0', '期末最核心！分“内部 λ=0”与“贴边 g=0”讨论求解，凸规划下即全局最优'],
          ['拉格朗日对偶', '任意约束（尤擅非凸下界或转换简化）', 'λ ≥ 0（对偶问题变量）', '先无约束对 x 求下确界得 q(λ) ≤ p*，再 max q(λ) 得最佳下界 d*']
        ]
      },
      'grp-pen': {
        title: '第 09 讲罚函数家族 3 兄弟对比',
        subtitle: '把约束问题转化成一系列“无约束子问题”，差异在于怎么罚款以及逼近方向',
        headers: ['方法', '子问题构造与参数趋势', '可处理约束', '从哪边逼近 & 关键差异'],
        rows: [
          ['外罚函数', 'Pᵣ = f + r(∑h² + ∑[min(0,g)]²)，r → +∞', '等式 + 不等式通吃', '从【可行域外】逼近；过程点非法，r→∞ 时子问题极度病态'],
          ['内点障碍法', 'B_μ = f - μ∑ln gⱼ(x)，μ → 0⁺', '仅限不等式（且有严格内点）', '全程守在【严格可行域内】；绝不能用于等式约束'],
          ['增广拉格朗日', 'Ψ = f - λh + ½σh²，更新 λ⁺ = λ - σh(x⁺)', '等式（可扩展不等式）', '融合乘子项与二次罚；有限 σ 即可精确收敛，告别病态']
        ]
      },
      'grp-feas': {
        title: '第 10 讲可行方向法 3 招对比',
        subtitle: '专治线性约束，全过程站在合法区里面贴着墙滑动，不踏出界外半步',
        headers: ['方法', '找方向手段', '核心矩阵/算子', '本质区别'],
        rows: [
          ['Zoutendijk 可行方向', '同时列可行 aⱼᵀd≥0 与下降 ∇fᵀd<0', '有效约束索引集 + α_max', '刻画合法下坡方向的一般条件；无方向可用即达到 KKT'],
          ['梯度投影法', '将负梯度 -∇f 正交投影到有效等式平面', 'P = I - Aᵀ(AAᵀ)⁻¹A', '保持全部 n 个变量维度，通过矩阵投影扣掉穿墙分量'],
          ['简约梯度法', '把变量拆分基变量 x_B 与自由变量 x_N', 'r = ∇_N f - Nᵀ(B⁻ᵀ∇_B f)', '直接借等式消元把问题压小到 n-m 维做链式求导']
        ]
      },
      'grp-qpsqp': {
        title: '第 11–12 讲 QP 与 SQP 家族对比',
        subtitle: '从“线性约束下直接吃透二次目标”，升级到“每步把弯曲约束拉直成一个 QP 子问题”',
        headers: ['方法', '目标与约束类型', '核心引擎', '停机与步长控制'],
        rows: [
          ['等式 QP（11讲）', '二次目标 + 线性等式 Ax=b', 'KKT 线性分块阵或零空间 x=x₀+Zz', '一步解出线性方程组直接拿到精确最优解 (x*, λ*)'],
          ['不等式 QP 有效集', '二次目标 + 线性不等式 aᵀx≥b', '维护工作集 Wₖ，每轮内层解等式 QP', 'd=0 算乘子（全≥0完工，踢负乘子边）；撞新墙停步加边，有限步必停'],
          ['SQP（12讲）', '一般非线性目标 + 非线性约束', '每步线性化约束 + 二次目标组成 QP 子问题求 dₖ', '每步只是近似，需用 L₁ 价值函数 φ₁(x)=f+w·违约 做线搜索检验']
        ]
      }
    },

    // ==================== 跨章高频符号撞车警报 ====================
    symbolAlerts: [
      {
        symbol: 'H',
        title: '同一个 H，在第 05 讲是“逆海森”，在第 11 讲变回“海森”！',
        detail: '【第 05 讲 DFP 拟牛顿】：B 是近似海森，H 是近似【逆】海森（Hy=s，方向直接乘 d=-Hg）。【第 11 讲二次规划 QP】：目标写作 ½xᵀHx + cᵀx，此时 H 又指回【原海森矩阵】！从 f=x²+2y² 读 H 时切记对角元是二阶偏导 (2, 4) 而不是 (1, 2)。'
      },
      {
        symbol: 'μ',
        title: '字母 μ 的三重身份（07 vs 08 vs 09 讲）',
        detail: '【第 07 讲 L-M】：正阻尼系数 (JᵀJ+μI)；【第 08 讲 KKT】：等式约束 hᵢ=0 的拉格朗日乘子（符号任意！）；【第 09 讲内点障碍】：渐降向 0⁺ 的对数障碍权重 -μ∑ln g。做题千万先看清当前章节身份！'
      },
      {
        symbol: 'g ≥ 0',
        title: '全书 4 章联动的唯一符号生死线',
        detail: '你们老师课件在【08 KKT】、【09 外罚/内点】、【11 有效集】、【12 SQP】全部死锁了同一套方向约定：g(x) ≥ 0！配套产生 L=f-λg、λ≥0、外罚 [min(0,g)]²、内点 -μln g、有效集踢 λ<0、L₁ 违约 max(0,-g)。考场看到 ≤ 号，第一秒必先翻写成 ≥ 0！'
      }
    ]
  };
})(window);
