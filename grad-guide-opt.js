/* 优化基础全部 37 节研究生引导数据 */
(function (global) {
  'use strict';

  Object.assign(global.GRAD_GUIDE, {
    // ==================== 100 衔接课 ====================
    '100.0': {
      importance: '概念理解',
      prereqs: ['prob_continuous'],
      why: '随机过程帮你算“给定参数 μ 时平均逗留时间 W 是多少”，而最优化要回答的是“如何在满足服务承诺（约束）下，把服务速率 μ 这个决策变量选到最省钱（目标最小）”。',
      formulaBlocks: [
        { label: 'M/M/1 性能约束', tex: 'W(\\mu) = \\frac{1}{\\mu - \\lambda} \\le W_{\\max}, \\quad \\mu > \\lambda' },
        { label: '优化建模三要素', tex: '\\min_{\\mu} \\text{Cost}(\\mu) \\quad \\text{s.t.} \\; W(\\mu) \\le W_{\\max}' }
      ],
      derivation: [
        { badge: '视角切换', text: '把原本已知的系统参数 μ 变成未知的自变量，把随机过程求出的期望性能指标变成约束不等式，就自然进入最优化问题。' }
      ],
      examTemplate: [
        '圈出能人为调节的“决策变量”（x 或 μ）。',
        '写出希望最小化或最大化的“目标函数” f(x)。',
        '把硬性指标限制写成等式 h(x)=0 或不等式 g(x)≥0 的“约束条件”。'
      ],
      pitfall: '不要把环境参数（如固定到达率 λ=4）错当成决策变量；只有你能主动决定的量才是变量。',
      symbolWarn: '从第 01 讲起进入最优化模块，后续的 λ 将大多指拉格朗日乘子，而 μ 会指 L-M 阻尼系数或内点障碍权重，注意切换视角！',
      widget: 'mm1Queue'
    },

    // ==================== 101 最优化理论基础 ====================
    '101.0': {
      importance: '概念理解',
      prereqs: ['prob_moments'],
      why: '把工程和经济问题抽象成数学规划标准形式 min f(x) s.t. x∈Ω，并分清“可行点”“可行域”“全局最优解”与“最优值”。',
      formulaBlocks: [
        { label: '一般数学规划', tex: '\\min_{\\mathbf{x}\\in\\mathbb{R}^n} f(\\mathbf{x}) \\quad \\text{s.t.} \\; \\mathbf{x} \\in \\Omega' },
        { label: '随机备货模型', tex: '\\min_{x \\in \\{2,3,4\\}} f(x) = E[(x-D)^2]' }
      ],
      derivation: [
        { badge: '概念区分', text: '“最优解 x*”是选出的自变量方案本身（如 x*=3 份），“最优值 f(x*)”是该方案代回目标得到的最小值（如 f(3)=1）。' }
      ],
      examTemplate: [
        '先由所有约束条件划定可行域 Ω，淘汰不满足约束的候选方案。',
        '在全部可行方案中计算并比较目标函数值 f(x)。',
        '答卷同时写清最优解 x* 和对应的最优值 f(x*)。'
      ],
      pitfall: '问“最优解”答 x*，问“最优值”答 f(x*)，二者答混会直接丢分。'
    },
    '101.1': {
      importance: '高频计算',
      prereqs: ['calc_grad_hessian', 'calc_taylor2'],
      why: '梯度 ∇f(x) 与海森矩阵 ∇²f(x) 是整个无约束优化的两把尺子：一阶梯度指明函数值在哪个方向涨得最快、哪个方向能下降；二阶海森矩阵描述曲面的弯曲程度。',
      formulaBlocks: [
        { label: '梯度与海森', tex: '\\nabla f(\\mathbf{x}) = \\left(\\frac{\\partial f}{\\partial x_1},\\dots,\\frac{\\partial f}{\\partial x_n}\\right)^\\top, \\quad (\\nabla^2 f)_{ij}=\\frac{\\partial^2 f}{\\partial x_i\\partial x_j}' },
        { label: '一阶泰勒近似', tex: 'f(\\mathbf{x}+\\mathbf{d}) \\approx f(\\mathbf{x}) + \\nabla f(\\mathbf{x})^\\top \\mathbf{d}' }
      ],
      derivation: [
        { badge: '方向导数', text: '把多变量函数沿着向量 d 的射线切开，其在该点的变化率就是内积 ∇f(x)ᵀd。只要内积严格小于 0，迈出足够小的一步函数值必然下降。' }
      ],
      examTemplate: [
        '对每个分量依次求一阶偏导，排成列向量写出通用梯度公式 ∇f(x)。',
        '将指定坐标代入 ∇f(x) 算出具体梯度向量（记住要写转置符号 ᵀ 或写成列向量）。',
        '再对梯度各分量求二阶偏导填成对称方阵 ∇²f(x)。'
      ],
      pitfall: '求混合偏导 ∂²f/(∂x∂y) 时必须确认海森矩阵关于主对角线对称；如果不对称，肯定有一项求导算错了！',
      widget: 'gradContour'
    },
    '101.2': {
      importance: '必考大题',
      prereqs: ['calc_convex', 'la_quad_pd'],
      why: '非凸函数遍地都是局部极小陷阱，只有“凸函数在凸集上”能保证：只要找到一个梯度为零的驻点（或 KKT 点），它就必定是全局最小点！',
      formulaBlocks: [
        { label: '凸函数定义', tex: 'f((1-t)\\mathbf{x}+t\\mathbf{y}) \\le (1-t)f(\\mathbf{x})+tf(\\mathbf{y}), \\quad \\forall t\\in[0,1]' },
        { label: '二阶充要判据', tex: 'f \\text{ 二阶可微} \\implies (f \\text{ 凸} \\iff \\nabla^2 f(\\mathbf{x}) \\succeq 0)' },
        { label: '全局最优性', tex: '\\text{无约束可微凸函数：} \\nabla f(\\mathbf{x}^*) = 0 \\iff \\mathbf{x}^* \\text{ 为全局最小点}' }
      ],
      derivation: [
        { badge: '弦在上方', text: '连接图像任意两点的直线段（弦）永远在函数曲线上方或重合，意味着函数没有向下的“山峰”或多余凹坑，只可能有一个大碗底。' },
        { badge: '海森正定性', text: '借助二阶泰勒余项 f(y)−f(x)−∇f(x)ᵀ(y−x) = ½(y−x)ᵀ∇²f(ξ)(y−x) ≥ 0，若海森半正定且 ∇f(x*)=0，则全空间任一点的函数值都 ≥ f(x*)。' }
      ],
      examTemplate: [
        '要证明一般多元二次可微函数是凸函数：先求海森矩阵 G=∇²f(x)。',
        '再用线代顺序主子式（或特征值）判断 G 是否半正定（严格凸需要全 >0 正定）。',
        '令 ∇f(x)=0 求出驻点，加上一句“由严格凸性知该驻点为唯一全局极小点”。'
      ],
      pitfall: '判别矩阵半正定时不能只算“顺序主子式 ≥ 0”！半正定必须检查**所有主子式**都 ≥ 0（例如 diag(0, −1) 的顺序主子式是 0, 0 但它并不半正定）；只有**严格正定**才只需要顺序主子式全 > 0。',
      widget: 'convexSecant'
    },
    '101.3': {
      importance: '高频计算',
      prereqs: ['calc_taylor2', 'calc_grad_hessian'],
      why: '所有数值迭代优化算法（最速下降、牛顿、共轭梯度、拟牛顿）都共享同一个总框架：找一个下降方向 dₖ，再挑一个步长 αₖ，按 xₖ₊₁ = xₖ + αₖdₖ 前进。',
      formulaBlocks: [
        { label: '迭代总公式', tex: '\\mathbf{x}_{k+1} = \\mathbf{x}_k + \\alpha_k \\mathbf{d}_k \\quad (\\alpha_k > 0)' },
        { label: '下降方向条件', tex: '\\mathbf{g}_k^\\top \\mathbf{d}_k < 0 \\quad (\\mathbf{g}_k = \\nabla f(\\mathbf{x}_k))' }
      ],
      derivation: [
        { badge: '一阶保证', text: '由 f(xₖ+αdₖ) = f(xₖ) + α gₖᵀdₖ + o(α)，只要 gₖᵀdₖ < 0，当 α>0 充分小时一次项主导，必有 f(xₖ+αdₖ) < f(xₖ)。' }
      ],
      examTemplate: [
        '先验证候选方向 dₖ 是否满足 gₖᵀdₖ < 0。',
        '若步长过大，可能出现“方向对但走飞了使函数值反而上升”，需通过线搜索缩小 αₖ。'
      ],
      pitfall: '方向矢量 dₖ 通常不做单位化直接乘 αₖ，注意代入 αₖ 时不要漏乘 dₖ 本身的模长倍数。'
    },

    // ==================== 102 线搜索技术 ====================
    '102.0': {
      importance: '高频计算',
      prereqs: ['calc_chain'],
      why: '一旦方向 dₖ 选定，多变量优化瞬间坍缩成只含步长 α≥0 的单变量函数 φ(α)=f(xₖ+αdₖ) 求极小问题。考试中二次函数精确步长有闭式公式，必须会推也会直接套用。',
      formulaBlocks: [
        { label: '沿线一维函数', tex: '\\phi(\\alpha) = f(\\mathbf{x}_k + \\alpha \\mathbf{d}_k), \\quad \\alpha \\ge 0' },
        { label: '正定二次函数闭式步长', tex: 'f(\\mathbf{x})=\\frac{1}{2}\\mathbf{x}^\\top G\\mathbf{x}+\\mathbf{c}^\\top\\mathbf{x} \\implies \\alpha_k = -\\frac{\\mathbf{g}_k^\\top \\mathbf{d}_k}{\\mathbf{d}_k^\\top G\\mathbf{d}_k}' }
      ],
      derivation: [
        { badge: '一维求导', text: '把 x=xₖ+αdₖ 代入 φ(α) 后直接对 α 求导：φ′(α) = ∇f(xₖ+αdₖ)ᵀdₖ = (gₖ + αGdₖ)ᵀdₖ。令 φ′(α)=0 即得精确步长闭式解 −(gₖᵀdₖ)/(dₖᵀGdₖ)。' }
      ],
      examTemplate: [
        '简单手算题：直接把坐标 (x₁+αd₁, x₂+αd₂) 代入 f 化成关于 α 的一元二次多项式，配方法或求导令零。',
        '正定二次型通用题：直接记闭式公式 αₖ = −(gₖᵀdₖ)/(dₖᵀGdₖ) 一步出数（注意负号！）。'
      ],
      pitfall: '闭式公式里的负号千万不能丢！因为是下降方向，分子 gₖᵀdₖ < 0，负负得正才保证步长 αₖ > 0。',
      widget: 'stepLengthArmijo'
    },
    '102.1': {
      importance: '高频计算',
      prereqs: ['calc_convex'],
      why: '当函数不好求导或没有显式表达式时，在单峰区间 [a,b] 内用“对称比例 0.382 / 0.618”插两个试探点比高度，每轮只需新算 1 个函数值就能将区间缩短为原来的 0.618 倍。',
      formulaBlocks: [
        { label: '两个内部试探点', tex: 'p = a + 0.382(b-a), \\quad q = a + 0.618(b-a)' },
        { label: '区间缩减规则', tex: '\\begin{cases} \\phi(p) \\le \\phi(q) \\implies [a, q], & \\text{下轮复用 } q_{\\text{new}}=p \\\\ \\phi(p) > \\phi(q) \\implies [p, b], & \\text{下轮复用 } p_{\\text{new}}=q \\end{cases}' }
      ],
      derivation: [
        { badge: '单峰淘汰原理', text: '区间内只有唯一极小点（先严减后严增）。若 φ(p) ≤ φ(q)，说明极小点不可能在 q 的右边（否则 p 到 q 还在下坡理应 φ(p)>φ(q) 矛盾），故可安全砍掉 [q,b]。' },
        { badge: '为什么选 0.618', text: '为了保证砍掉一端后，留下来的那个旧内点在新区间里的比例恰好还是 0.618 或 0.382，实现每轮只多算 1 次函数值（比例满足 τ²=1−τ ⇒ τ≈0.618）。' }
      ],
      examTemplate: [
        '画出区间数轴依次标出 a, p, q, b 和对应的函数值。',
        '遵循“砍掉远离更低点那一侧”原则：谁高就砍谁那一侧的边界（φ(p)≤φ(q) 砍右段 [q,b]；反之砍左段 [a,p]）。',
        '进入第二轮时把留下的内点直接抄下来当新内点，只新算另一个对称点。'
      ],
      pitfall: '别把 0.382 和 0.618 对应哪段砍哪段记反：口诀是“保留低点周围，砍掉高点外侧”。',
      widget: 'goldenSection'
    },
    '102.2': {
      importance: '必考大题',
      prereqs: ['calc_chain'],
      why: '实际算法很少费劲做精确线搜索，一般用“回溯线搜索 + Armijo 充分下降准则”：从大步长 α=1 开始试，只要实际下降达到预估切线下降的一小部分比例 σ∈(0,1) 就收手。',
      formulaBlocks: [
        { label: 'Armijo 充分下降条件', tex: 'f(\\mathbf{x}_k + \\alpha \\mathbf{d}_k) \\le f(\\mathbf{x}_k) + \\sigma \\alpha \\mathbf{g}_k^\\top \\mathbf{d}_k \\quad (0<\\sigma<1)' },
        { label: '回溯试探序列', tex: '\\alpha = 1, \\; \\rho, \\; \\rho^2, \\dots \\quad (\\text{常取 } \\rho=\\frac{1}{2}, \\; \\sigma=0.1)' }
      ],
      derivation: [
        { badge: '为什么加 σ', text: '仅要求 f(x+αd)<f(x) 可能出现步长太大跨过谷底但恰好微弱下降导致震荡不收敛。用折减后的切线 f(x)+σαgᵀd 划一条及格线，迫使每一步下降量和步长 α 成正比。' }
      ],
      examTemplate: [
        '先在当前点 xₖ 算出固定基准值 f(xₖ) 和初始斜率 gₖᵀdₖ（必为负数）。',
        '从 α=1 起测试：左端算真实新值 f(xₖ+αdₖ)，右端算及格线 f(xₖ)+σαgₖᵀdₖ。',
        '若 左 ≤ 右 则通过停下；否则把 α 减半（乘 ρ），重新算左端和右端再比较。'
      ],
      pitfall: '步长缩减后，右边的及格线 f(xₖ)+σαgₖᵀdₖ 也会跟着一起变（因为里面有 α），千万不要拿 α=1 算的及格线去卡 α=1/2！',
      widget: 'stepLengthArmijo'
    },

    // ==================== 103 最速下降法和牛顿法 ====================
    '103.0': {
      importance: '必考大题',
      prereqs: ['calc_grad_hessian', 'calc_chain'],
      why: '最经典的一阶优化算法：每步都取局部最陡峭的负梯度方向 dₖ=−gₖ。思路极简单但有一个致命缺陷——在条件数大的扁椭圆等高线上会走直角“锯齿”，收敛很慢。',
      formulaBlocks: [
        { label: '最速下降更新', tex: '\\mathbf{d}_k = -\\mathbf{g}_k, \\qquad \\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\mathbf{g}_k' },
        { label: '二次精确步长', tex: '\\alpha_k = \\frac{\\mathbf{g}_k^\\top \\mathbf{g}_k}{\\mathbf{g}_k^\\top G \\mathbf{g}_k}' }
      ],
      derivation: [
        { badge: '柯西不等式', text: '在所有单位方向 ||d||=1 中使方向导数 gᵀd 最小，由柯西不等式 gᵀd ≥ −||g||·||d||，等号恰好在 d = −g/||g|| 时取到，所以负梯度方向局部下降最快。' },
        { badge: '锯齿成因', text: '若用精确线搜索，到达新点 xₖ₊₁ 时切线必须相切于某等高线，即 gₖ₊₁ᵀdₖ = 0 ⇒ gₖ₊₁ᵀgₖ = 0，相邻两步永远垂直，在扁峡谷只能呈之字形龟速前进。' }
      ],
      examTemplate: [
        '在 xₖ 算梯度 gₖ = ∇f(xₖ)，取 dₖ = −gₖ。',
        '按题目要求算步长 αₖ（精确步长用 (gᵀg)/(gᵀGg)，或用 Armijo 回溯）。',
        '更新 xₖ₊₁ = xₖ + αₖdₖ，再到新点重新算 gₖ₊₁（不可直接复用旧梯度）。'
      ],
      pitfall: '算第二步时一定要拿新坐标 x₁ 重新代回 ∇f 算新梯度 g₁！另外最速下降法只看一阶斜率，不能自适应不同坐标轴的拉伸尺度。',
      widget: 'gradContour'
    },
    '103.1': {
      importance: '必考大题',
      prereqs: ['calc_taylor2', 'la_vec_deriv', 'la_quad_pd'],
      why: '最速下降法为什么走弯路？因为它丢掉了二阶弯曲信息！牛顿法完整保留二阶泰勒展开，直接跳到局部抛物面的最低点，在谷底附近具有极快的二阶收敛速度。',
      formulaBlocks: [
        { label: '局部二次模型', tex: 'q(\\mathbf{d}) = f(\\mathbf{x}_k) + \\mathbf{g}_k^\\top \\mathbf{d} + \\frac{1}{2}\\mathbf{d}^\\top G_k \\mathbf{d}' },
        { label: '牛顿方程', tex: 'G_k \\mathbf{d}_k = -\\mathbf{g}_k \\implies \\mathbf{x}_{k+1} = \\mathbf{x}_k - G_k^{-1}\\mathbf{g}_k' }
      ],
      derivation: [
        { badge: '对 d 求导令零', text: '将二阶泰勒模型 q(d) 对位移向量 d 求梯度：∇q(d) = gₖ + Gₖd = 0，立即得出线性方程组 Gₖd = −gₖ（一元时即 d = −f′(x)/f″(x)）。' },
        { badge: '为什么一步直达', text: '若原函数本身就是正定二次函数，它的二阶泰勒模型与原函数完全重合，没有高阶误差，所以从任意起点出发只需 1 步直接落到全局最小点！' }
      ],
      examTemplate: [
        '在当前点同时算出梯度向量 gₖ 与海森矩阵 Gₖ = ∇²f(xₖ)。',
        '检验 Gₖ 是否正定（若题目涉及方向可靠性）。',
        '解线性方程组 Gₖdₖ = −gₖ（手算二阶矩阵可用伴随公式或消元，比先求 Gₖ⁻¹ 再相乘更快），然后更新 xₖ₊₁ = xₖ + dₖ。'
      ],
      pitfall: '记住牛顿法本身自带步长（相当于 α=1），即 dₖ = −Gₖ⁻¹gₖ 是完整的位移矢量！另外当 Gₖ 不正定时，牛顿方程解出的可能不是下降方向（需做修正牛顿）。',
      widget: 'newtonCompare'
    },
    '103.2': {
      importance: '高频计算',
      prereqs: ['calc_taylor2', 'la_quad_pd'],
      why: '在远离最优点的高次非线性函数上，纯牛顿步 α=1 可能会直接迈飞使函数值暴涨。阻尼牛顿法把“牛顿方程”只用来算方向 dᴺ，再套上 Armijo 线搜索确定步长 α。',
      formulaBlocks: [
        { label: '阻尼牛顿步', tex: 'G_k \\mathbf{d}_k^N = -\\mathbf{g}_k, \\qquad \\mathbf{x}_{k+1} = \\mathbf{x}_k + \\alpha_k \\mathbf{d}_k^N' },
        { label: '下降性保证', tex: 'G_k \\succ 0,\\; \\mathbf{g}_k\\ne 0 \\implies \\mathbf{g}_k^\\top \\mathbf{d}_k^N = -\\mathbf{g}_k^\\top G_k^{-1}\\mathbf{g}_k < 0' }
      ],
      derivation: [
        { badge: '方向与步长结合', text: '只要海森矩阵 Gₖ 对称正定，其逆矩阵 Gₖ⁻¹ 也对称正定，从而保证牛顿方向一定是下降方向，回溯线搜索必定能找到满足 Armijo 条件的有效步长。' }
      ],
      examTemplate: [
        '先解牛顿方程 Gₖdᴺ = −gₖ 算出完整的牛顿方向 dᴺ。',
        '从 α=1 开始逐次减半检验 Armijo 条件 f(xₖ+αdᴺ) ≤ f(xₖ) + σα gₖᵀdᴺ。',
        '一经满足立刻停下更新 xₖ₊₁ = xₖ + αdᴺ。'
      ],
      pitfall: '算局部线性预期下降量 gₖᵀdᴺ 时，必须乘的是整支牛顿方向 dᴺ 和 α，不要误乘成归一化方向。'
    },

    // ==================== 104 共轭梯度法 ====================
    '104.0': {
      importance: '必考大题',
      prereqs: ['la_quad_pd'],
      why: '为了既不像最速下降那样走直角锯齿，又不想像牛顿法那样计算和存储高维海森逆矩阵，我们引入“按矩阵 G 加权互相正交”的共轭方向，沿每个方向各走一次极小化就能直达二次碗底。',
      formulaBlocks: [
        { label: 'G 共轭定义', tex: '\\mathbf{u}\\ne 0,\\; \\mathbf{v}\\ne 0,\\quad \\mathbf{u}^\\top G \\mathbf{v} = 0' },
        { label: '几何意义', tex: '\\text{如果 } G=I \\text{（圆碗），} G \\text{ 共轭退化为普通正交 } \\mathbf{u}^\\top \\mathbf{v}=0' }
      ],
      derivation: [
        { badge: '拉伸还原圆碗', text: '对于正定矩阵 G=L Lᵀ，令 y=Lᵀx 把扁椭圆等高线拉回标准同心圆；在圆里沿着互相正交的方向各精确搜索一次就到圆心，翻译回原坐标就变成 uᵀGv=0。' }
      ],
      examTemplate: [
        '先算出矩阵乘法列向量 Gv。',
        '再做普通向量点乘 uᵀ(Gv)，看结果是否严格等于 0（同时确认 u、v 都非零）。'
      ],
      pitfall: '注意 G 共轭与普通垂直 uᵀv=0 不是一回事！只要 G 不是单位矩阵倍数，uᵀGv=0 时 uᵀv 通常不为 0。'
    },
    '104.1': {
      importance: '必考大题',
      prereqs: ['calc_chain', 'la_quad_pd'],
      why: 'Fletcher–Reeves (FR) 共轭梯度法是期末手算核心必考大题！它仅靠相邻两次梯度就能自动生成相互共轭的搜索方向，对于 n 维正定二次函数，在精确线搜索下**至多 n 步**必达精确极小点。',
      formulaBlocks: [
        { label: '初始化 (k=0)', tex: '\\mathbf{d}_0 = -\\mathbf{g}_0' },
        { label: 'FR 组合系数 β', tex: '\\beta_k = \\frac{\\mathbf{g}_{k+1}^\\top \\mathbf{g}_{k+1}}{\\mathbf{g}_k^\\top \\mathbf{g}_k} = \\frac{\\|\\mathbf{g}_{k+1}\\|^2}{\\|\\mathbf{g}_k\\|^2}' },
        { label: '新方向更新', tex: '\\mathbf{d}_{k+1} = -\\mathbf{g}_{k+1} + \\beta_k \\mathbf{d}_k' }
      ],
      derivation: [
        { badge: '为什么这样凑 β', text: '我们要让新方向 d₁ = −g₁ + β₀d₀ 与旧方向 d₀ 关于 G 共轭，即 d₁ᵀGd₀ = 0。解出 β₀ = (g₁ᵀGd₀)/(d₀ᵀGd₀)，利用精确线搜索正交性及梯度差 g₁−g₀ = α₀Gd₀ 化简，即得到无需矩阵 G 的 FR 公式 ||g₁||²/||g₀||²。' }
      ],
      examTemplate: [
        '第 0 步：算 g₀，取 d₀=−g₀，算精确步长 α₀ = −(g₀ᵀd₀)/(d₀ᵀGd₀)，更新 x₁=x₀+α₀d₀。',
        '第 1 步：算新梯度 g₁（如不为零，应满足 g₁ᵀd₀=0，可顺手自查计算对不对！），算 β₀=||g₁||²/||g₀||²。',
        '合成 d₁=−g₁+β₀d₀，再算精确步长 α₁ = −(g₁ᵀd₁)/(d₁ᵀGd₁)，更新 x₂。对二维二次型，此时 g₂ 必为 (0,0)ᵀ！'
      ],
      pitfall: 'FR 公式分子是**新**梯度的模方 ||gₖ₊₁||²，分母是**旧**梯度的模方 ||gₖ||²，写反了不仅不共轭还可能发散！另外每次算完精确步长可以顺手查一下 gₖ₊₁ᵀdₖ 是否为 0，这是绝佳的自检手段。',
      widget: 'newtonCompare'
    },

    // ==================== 105 拟牛顿法 ====================
    '105.0': {
      importance: '必考大题',
      prereqs: ['calc_taylor2', 'la_vec_deriv'],
      why: '牛顿法每次都要算海森矩阵还要解大型线性方程组，太贵了！拟牛顿法的核心智慧是：不求二阶导，而是利用走过的一步位移 sₖ 和观察到的梯度变化 yₖ，反过来“猜”出曲率矩阵 B 或其逆 H。',
      formulaBlocks: [
        { label: '位移与梯度差', tex: '\\mathbf{s}_k = \\mathbf{x}_{k+1} - \\mathbf{x}_k, \\qquad \\mathbf{y}_k = \\mathbf{g}_{k+1} - \\mathbf{g}_k' },
        { label: '拟牛顿方程（核心）', tex: 'B_{k+1} \\mathbf{s}_k = \\mathbf{y}_k \\quad \\text{或} \\quad H_{k+1} \\mathbf{y}_k = \\mathbf{s}_k' }
      ],
      derivation: [
        { badge: '中值定理联系', text: '由微积分基本定理，梯度差 yₖ = ∇f(xₖ+₁) − ∇f(xₖ) ≈ ∇²f(xₖ+₁)(xₖ₊₁−xₖ) = G sₖ。因此要求我们构造的近似海森矩阵 Bₖ₊₁ 必须能解释刚刚这一步的梯度变化，即满足 Bₖ₊₁sₖ=yₖ。' }
      ],
      examTemplate: [
        '记住两组记号：s = 新位置 − 旧位置，y = 新梯度 − 旧梯度（千万别减反）。',
        '更新近似海森 B 时用 Bs=y，搜索方向解 Bd=−g；更新近似逆海森 H 时用 Hy=s，搜索方向直接算 d=−Hg。'
      ],
      pitfall: '若把 sₖ 或 yₖ 的减法顺序颠倒一个（比如算成 旧−新），会导致 sᵀy < 0，破坏正定性甚至让算法朝极大值方向跑！'
    },
    '105.1': {
      importance: '必考大题',
      prereqs: ['la_quad_pd'],
      why: 'BFGS 是当今数值最优化公认性能最强的拟牛顿法（Python scipy、MATLAB fminunc 默认核心）。考题常考手算一步矩阵 B₁ 更新并验算 B₁s₀ = y₀。',
      formulaBlocks: [
        { label: 'BFGS 曲率更新', tex: 'B_{k+1} = B_k - \\frac{(B_k \\mathbf{s}_k)(B_k \\mathbf{s}_k)^\\top}{\\mathbf{s}_k^\\top B_k \\mathbf{s}_k} + \\frac{\\mathbf{y}_k \\mathbf{y}_k^\\top}{\\mathbf{s}_k^\\top \\mathbf{y}_k}' },
        { label: '遗传正定条件', tex: 'B_k \\succ 0 \\text{ 且 } \\mathbf{s}_k^\\top \\mathbf{y}_k > 0 \\implies B_{k+1} \\succ 0' }
      ],
      derivation: [
        { badge: '秩 2 修正逻辑', text: '把原矩阵 B 乘以 s 得到 Bs，第一项减去 (Bs)(Bs)ᵀ/(sᵀBs) 恰好把 B 在 s 方向上的旧曲率清零（作用在 s 上得 Bs−Bs=0），第二项加上 yyᵀ/(sᵀy) 恰好把新曲率装上去（作用在 s 上得 y），从而完美满足 Bₖ₊₁s=y 且保持对称！' }
      ],
      examTemplate: [
        '先算两个列向量：u = Bₖsₖ 和 yₖ；再算两个标量分母：sₖᵀu 和 sₖᵀyₖ（先检查 sₖᵀyₖ > 0！）。',
        '分别写出外积矩阵 uuᵀ（列乘行得方阵！）和 yₖyₖᵀ，各自除以对应标量分母。',
        '按 Bₖ₊₁ = Bₖ − 项1 + 项2 合并，算完立刻乘一次 sₖ 看结果是不是正好等于 yₖ！'
      ],
      pitfall: '注意分子 (Bs)(Bs)ᵀ 和 yyᵀ 是**列向量乘行向量（外积，结果是 n×n 矩阵）**，而分母 sᵀBs 和 sᵀy 是**行向量乘列向量（内积，结果是一个实数）**！'
    },
    '105.2': {
      importance: '必考大题',
      prereqs: ['la_quad_pd'],
      why: 'DFP 算法是历史上第一个拟牛顿法，它直接更新海森逆矩阵的近似 Hₖ，从而省去每步解线性方程组 Bd=−g 的步骤，算出 H 后一次矩阵乘法 d=−Hg 即可得到方向。',
      formulaBlocks: [
        { label: 'DFP 逆曲率更新', tex: 'H_{k+1} = H_k - \\frac{(H_k \\mathbf{y}_k)(H_k \\mathbf{y}_k)^\\top}{\\mathbf{y}_k^\\top H_k \\mathbf{y}_k} + \\frac{\\mathbf{s}_k \\mathbf{s}_k^\\top}{\\mathbf{s}_k^\\top \\mathbf{y}_k}' },
        { label: '对偶记忆技巧', tex: '\\text{把 BFGS 公式里的 } (B, \\mathbf{s}, \\mathbf{y}) \\text{ 互换成 } (H, \\mathbf{y}, \\mathbf{s}) \\text{ 就立刻得到 DFP！}' }
      ],
      derivation: [
        { badge: '对偶关系', text: '比较方程 Bs=y 与 Hy=s，只需把 B 换成 H、把 s 和 y 对调，BFGS 公式立刻变成 DFP 公式；若想求 BFGS 的逆矩阵公式，也有对应的 Sherman-Morrison 对偶形式。' }
      ],
      examTemplate: [
        '记牢“B 配 s，H 配 y”：DFP 更新 H，所以先算列向量 Hy，分母是 yᵀHy 和 sᵀy。',
        '代入 DFP 公式得出 H₁，立刻左乘一次 y₀ 验证是否等于 s₀。',
        '最后求下一步方向时别忘负号：d₁ = −H₁g₁。'
      ],
      pitfall: '考试最容易把 BFGS 和 DFP 的分子搞混：记住更新 B 就减 (Bs)(Bs)ᵀ 加 yyᵀ；更新 H 就减 (Hy)(Hy)ᵀ 加 ssᵀ。',
      symbolWarn: '讲义 05 中 B≈G（近似海森），H≈G⁻¹（近似逆海森）；别与第 11 讲二次规划中把海森矩阵记成 H 搞混！'
    },

    // ==================== 106 信赖域方法 ====================
    '106.0': {
      importance: '高频计算',
      prereqs: ['calc_taylor2'],
      why: '线搜索是“先定方向再搜步长”，一旦方向不好步长再怎么调也白搭；信赖域反过来，“先划一个可信圆圈 ||d||≤Δ，在圆圈里同时决定最佳方向和步长”。',
      formulaBlocks: [
        { label: '信赖域子问题', tex: '\\min_{\\mathbf{d}} q_k(\\mathbf{d}) = \\mathbf{g}_k^\\top \\mathbf{d} + \\frac{1}{2}\\mathbf{d}^\\top B_k \\mathbf{d} \\quad \\text{s.t.} \\; \\|\\mathbf{d}\\| \\le \\Delta_k' }
      ],
      derivation: [
        { badge: '为什么要信赖域', text: '二阶泰勒模型只在当前点附近 Δ 半径内才靠谱。即使 Bₖ 不正定（牛顿法会失效甚至炸飞），只要加上球域约束 ||d||≤Δ，在有界闭球上求连续函数最小值一定有解！' }
      ],
      examTemplate: [
        '先不管约束 ||d||≤Δ，求二次函数 q(d) 的无约束极小点（如解 Bd=−g）。',
        '检查该点是否落在半径 Δ 内（||d||≤Δ）：若在内直接取它；若超界（或开口向下），则最优解必取在边界 ||d||=Δ 上。'
      ],
      pitfall: '信赖域求出来的 d 是**位移向量**，更新后的新点坐标是 xₖ + d，不要把 d 直接当成新坐标 xₖ₊₁！',
      widget: 'trustRegion'
    },
    '106.1': {
      importance: '高频计算',
      prereqs: ['calc_taylor2'],
      why: '试走出候选步 d 后，怎么决定“接受还是退回这一步”以及“下一轮放大还是缩小信赖域半径 Δ”？核心判据就是真实下降与模型预测下降的比值 r。',
      formulaBlocks: [
        { label: '下降比值 r', tex: 'r_k = \\frac{\\Delta f_k}{\\Delta q_k} = \\frac{f(\\mathbf{x}_k) - f(\\mathbf{x}_k+\\mathbf{d}_k)}{q_k(0) - q_k(\\mathbf{d}_k)}' },
        { label: '半径调节常规规则', tex: '\\begin{cases} r_k < 0.25 & \\text{模型不准，缩小 } \\Delta_{k+1} \\text{（若 } r_k \\le 0 \\text{ 则拒绝步长留原地）} \\\\ r_k > 0.75 \\text{ 且 } \\|\\mathbf{d}_k\\|=\\Delta_k & \\text{模型极准且被边界卡住，扩大 } \\Delta_{k+1} \\end{cases}' }
      ],
      derivation: [
        { badge: '比值含义', text: 'r≈1 说明二次近似模型和真实函数高度贴合，可以放心接受并考虑扩大信任圈；r≤0 说明试走后真实函数反而升高了，必须留在原地并把信任圈缩半。' }
      ],
      examTemplate: [
        '先算分子实际下降 Δf = f(x) − f(x+d)（旧减新，正数表示下降）。',
        '再算分母预测下降 Δq = q(0) − q(d) = −(gᵀd + ½dᵀBd)（必为正数）。',
        '算出比值 r=Δf/Δq，按题干给定阈值（如 0.25 与 0.75）给出是否接收步长及新半径 Δₖ₊₁。'
      ],
      pitfall: '分子分母都是“**旧值减新值**”！若算成新减旧会使 r 符号全反。另外只有当 r>0.75 **且**步长触碰到半径边界 ||d||=Δ 时才需要扩大半径。'
    },
    '106.2': {
      importance: '高频计算',
      prereqs: ['calc_chain'],
      why: '高维情形精准求解球域内二次规划子问题成本不低，而柯西点（Cauchy point）提供了一个零开销兜底方案：在负梯度这条直线上找信赖域内使模型 q(d) 最小的点，足以保证算法全局收敛。',
      formulaBlocks: [
        { label: '柯西点定义', tex: '\\mathbf{d}_k^C = -t_k \\mathbf{g}_k, \\quad t_k = \\arg\\min_{0 \\le t \\le \\Delta_k/\\|\\mathbf{g}_k\\|} q_k(-t\\mathbf{g}_k)' },
        { label: '闭式解', tex: 't_k = \\begin{cases} \\frac{\\Delta_k}{\\|\\mathbf{g}_k\\|}, & \\mathbf{g}_k^\\top B_k\\mathbf{g}_k \\le 0 \\\\ \\min\\left(\\frac{\\|\\mathbf{g}_k\\|^2}{\\mathbf{g}_k^\\top B_k\\mathbf{g}_k}, \\frac{\\Delta_k}{\\|\\mathbf{g}_k\\|}\\right), & \\mathbf{g}_k^\\top B_k\\mathbf{g}_k > 0 \\end{cases}' }
      ],
      derivation: [
        { badge: '一元分段极小', text: '把 d=−tg 代入 q(d) 化成关于 t 的一元二次函数 −||g||²t + ½(gᵀBg)t²，约束是闭区间 [0, Δ/||g||]。若二次项系数 ≤0，函数一直单调递减，最小值取右端点；若 >0，则看抛物线对称轴是否超出区间右端点。' }
      ],
      examTemplate: [
        '写 d=−tg（或者先单位化 −g/||g||），代入 q(d) 写成关于 t 的一元二次函数。',
        '由 ||d||≤Δ 求出 t 的最大允许上限 t_max = Δ/||g||。',
        '比较对称轴 t* 与 t_max 谁更小，取两者较小值乘回 −g 即得 dᶜ。'
      ],
      pitfall: '求 t 的上限时必须是 ||−tg|| = t||g|| ≤ Δ，别忘了除以梯度的范数 ||g||！',
      widget: 'trustRegion'
    },

    // ==================== 107 非线性最小二乘问题 ====================
    '107.0': {
      importance: '高频计算',
      prereqs: ['calc_grad_hessian', 'la_vec_deriv'],
      why: '工程测量拟合模型中目标函数具有极其特殊的结构 f(x)=½∑ Fᵢ(x)²=½||F(x)||²。利用这种结构可以把一阶梯度和二阶海森直接写进残差向量 F 和雅可比矩阵 J 里。',
      formulaBlocks: [
        { label: '目标与残差向量', tex: 'f(\\mathbf{x}) = \\frac{1}{2}\\sum_{i=1}^m F_i(\\mathbf{x})^2 = \\frac{1}{2} F(\\mathbf{x})^\\top F(\\mathbf{x})' },
        { label: '精确梯度与海森', tex: '\\nabla f(\\mathbf{x}) = J(\\mathbf{x})^\\top F(\\mathbf{x}), \\quad \\nabla^2 f(\\mathbf{x}) = J^\\top J + \\sum_{i=1}^m F_i(\\mathbf{x})\\nabla^2 F_i(\\mathbf{x})' }
      ],
      derivation: [
        { badge: '雅可比结构', text: '第 i 行第 j 列为 ∂Fᵢ/∂xⱼ 的矩阵叫雅可比矩阵 J(x)。对 ½FᵀF 求导一次出现 JᵀF；再求导一次，乘积法则分出“一阶导的平方项 JᵀJ”和“残差乘二阶导项 ∑Fᵢ∇²Fᵢ”。' }
      ],
      examTemplate: [
        '先列出所有残差分量函数 F₁(x), …, Fₘ(x) 排成列向量 F(x)。',
        '求各残差对各个未知参数的一阶偏导，写出 m×n 维雅可比矩阵 J(x)。',
        '用公式 JᵀF 写出梯度，直接算近似海森 JᵀJ。'
      ],
      pitfall: '注意雅可比矩阵 J 的行数等于观测记录条数 m，列数等于未知参数个数 n；算梯度时是 JᵀF（转置乘 F），千万不要漏转置！'
    },
    '107.1': {
      importance: '高频计算',
      prereqs: ['la_vec_deriv', 'calc_taylor2'],
      why: '精确算所有残差的二阶导 ∑Fᵢ∇²Fᵢ 代价太大，而且拟合接近正确时残差 Fᵢ 趋于 0。高斯–牛顿法干脆扔掉这一项，用 JᵀJ 近似海森矩阵，相当于直接对残差本身做一阶线性化！',
      formulaBlocks: [
        { label: '残差线性近似', tex: 'F(\\mathbf{x}_k + \\mathbf{d}) \\approx F(\\mathbf{x}_k) + J(\\mathbf{x}_k)\\mathbf{d}' },
        { label: '高斯–牛顿方程', tex: '(J_k^\\top J_k) \\mathbf{d}_k = -J_k^\\top F(\\mathbf{x}_k)' }
      ],
      derivation: [
        { badge: '线性最小二乘子问题', text: '把线性化后的残差 Fₖ+Jₖd 代回平方和 min ½||Fₖ+Jₖd||²，展开并对 d 求导令零，立得正规方程 (JₖᵀJₖ)d = −JₖᵀFₖ。不需要算任何二阶偏导！' }
      ],
      examTemplate: [
        '在当前点 xₖ 算出残差向量 Fₖ 和雅可比矩阵 Jₖ。',
        '分别计算半正定矩阵 JₖᵀJₖ 和右端向量 −JₖᵀFₖ。',
        '解线性方程组得高斯–牛顿方向 dₖ，注意在大步可能失效时配合线搜索 xₖ₊₁=xₖ+αdₖ。'
      ],
      pitfall: '如果 JₖᵀJₖ 奇异或病态（例如参数列相关或残差在大步下反升），高斯–牛顿方程会无解或迈飞，这就是下面引入 L-M 方法的原因！'
    },
    '107.2': {
      importance: '高频计算',
      prereqs: ['la_quad_pd'],
      why: 'Levenberg–Marquardt (L-M) 方法在高斯–牛顿的系数矩阵对角线上加上正常数阻尼项 μI，一箭双雕：既确保矩阵永远对称正定可逆，又能用 μ 控制步子大小（相当于隐式信赖域）。',
      formulaBlocks: [
        { label: 'L-M 迭代方程', tex: '(J_k^\\top J_k + \\mu_k I) \\mathbf{d}_k = -J_k^\\top F(\\mathbf{x}_k), \\quad \\mu_k > 0' },
        { label: '双极限特性', tex: '\\mu_k \\to 0 \\implies \\text{退回高斯–牛顿}; \\qquad \\mu_k \\to \\infty \\implies \\mathbf{d}_k \\approx -\\frac{1}{\\mu_k}\\mathbf{g}_k\\;(\\text{短负梯度步})' }
      ],
      derivation: [
        { badge: '惩罚步长长度', text: '把子问题目标加上正则惩罚项 min ½||Fₖ+Jₖd||² + ½μ||d||²，对 d 求导令零立即推得 (JₖᵀJₖ+μI)d = −JₖᵀFₖ。由于 JᵀJ 半正定且 μ>0，相加后特征值全 >0 必正定可逆！' }
      ],
      examTemplate: [
        '先算出高斯–牛顿的两部分 JᵀJ 和 −JᵀF。',
        '在 JᵀJ 的主对角线上每个元素都加上题目给定的 μ。',
        '解正定线性方程组求出 L-M 步 dₖ，更新 xₖ₊₁ = xₖ + dₖ。'
      ],
      pitfall: '加阻尼项 μI 时，只加在左侧矩阵 JᵀJ 的对角线上，等号右端 −JᵀF 不变；另外增大 μ 会使步长变短且更偏向负梯度方向。',
      symbolWarn: '注意讲义 07 中的 μ 是正阻尼系数，不要和随机过程服务率、讲义 09 对数障碍权重搞混。'
    },

    // ==================== 108 最优性条件 ====================
    '108.0': {
      importance: '必考大题',
      prereqs: ['opt_lagrange'],
      why: '从无约束走向有约束优化：在等式约束 h(x)=0 的曲面上，什么时候一步也找不到更低点了？当目标梯度与约束曲面的法向量（约束梯度）完全共线时，沿着曲面切线没有任何下降分量。',
      formulaBlocks: [
        { label: '拉格朗日函数', tex: 'L(\\mathbf{x}, \\boldsymbol{\\lambda}) = f(\\mathbf{x}) - \\sum_{i=1}^m \\lambda_i h_i(\\mathbf{x})' },
        { label: '一阶必要条件', tex: '\\nabla f(\\mathbf{x}^*) = \\sum_{i=1}^m \\lambda_i \\nabla h_i(\\mathbf{x}^*), \\quad h_i(\\mathbf{x}^*)=0' }
      ],
      derivation: [
        { badge: '几何共线意义', text: '所有沿着等式约束面允许移动的切向量 d 都满足 ∇hᵀd=0（垂直于法线 ∇h）。如果最优点处 ∇fᵀd=0 对所有切向量成立，说明 ∇f 必须正比于法线 ∇h，比例系数就是乘子 λ！' }
      ],
      examTemplate: [
        '写拉格朗日函数 L(x,λ) = f(x) − ∑ λᵢhᵢ(x)（等式乘子 λ 可正可负可零）。',
        '对每个变量 xⱼ 求偏导令零 ∂L/∂xⱼ=0，并与所有原等式 hᵢ(x)=0 联立方程组。',
        '解出候选点，结合目标凸性或二阶条件（在切平面上正定）判定是否为最小点。'
      ],
      pitfall: '等式约束的拉格朗日乘子 λ **没有正负号限制**（可以是负数），千万不要画蛇添足强加 λ≥0！',
      widget: 'kktGeometry'
    },
    '108.1': {
      importance: '必考大题',
      prereqs: ['opt_lagrange', 'calc_convex'],
      why: 'KKT 条件是整个《优化基础》期末试卷**分值最高、出现概率最大**的核心大题！在等式乘子的基础上，把不等式约束写成 g(x)≥0，并规定边界只能往可行域里“推”（即 λ≥0）以及互补松弛 λg=0。',
      formulaBlocks: [
        { label: '课件标准约定', tex: '\\min f(\\mathbf{x}) \\quad \\text{s.t.} \\; g_j(\\mathbf{x}) \\ge 0, \\; h_i(\\mathbf{x})=0' },
        { label: '拉格朗日函数', tex: 'L(\\mathbf{x}, \\boldsymbol{\\lambda}, \\boldsymbol{\\mu}) = f(\\mathbf{x}) - \\sum_j \\lambda_j g_j(\\mathbf{x}) - \\sum_i \\mu_i h_i(\\mathbf{x})' },
        { label: 'KKT 四条核对清单', tex: '① \\nabla_x L = 0 \\quad ② g_j\\ge 0, h_i=0 \\quad ③ \\lambda_j \\ge 0 \\quad ④ \\lambda_j g_j = 0' }
      ],
      derivation: [
        { badge: '为什么 λ≥0', text: '把 g(x)≥0 边界比作一堵墙，∇g 指向允许区域内部（安全方向）。要让小铁球被墙稳稳拦住停在边界，目标下降方向 −∇f 必须一头撞进墙外（反向），即 −∇f = −λ∇g ⇒ ∇f = λ∇g 且 λ ≥ 0。' },
        { badge: '互补松弛威力', text: '条件 λⱼgⱼ=0 说明每个不等式只有两种命运：要么在内部没起作用 (gⱼ>0 ⇒ 必有 λⱼ=0)，要么贴死在边界起作用 (gⱼ=0 ⇒ λⱼ≥0 待解)。' }
      ],
      examTemplate: [
        '第一步：先把题目里所有不等式统一改写成“≥ 0”形式 gⱼ(x)≥0（若原题给 x≤2，改写为 2−x≥0！），然后列出 L = f − ∑λⱼgⱼ − ∑μᵢhᵢ。',
        '第二步：列出全部 4 条 KKT 条件（驻点、原始可行、乘子非负、互补松弛），按各不等式“是 >0（令 λⱼ=0）还是 =0（令 gⱼ=0）”分情况讨论求解。',
        '第三步：舍去不满足 λⱼ≥0 或 gⱼ≥0 的伪解，最后若问题为凸规划（f 凸、g 凹、h 仿射），明确声明“由凸规划知该 KKT 点为全局最优解”。'
      ],
      pitfall: '最高频丢分错误：不等式写成了 x−2 ≤ 0 却忘了翻号直接代入 L=f−λg，导致解出乘子符号全反！牢记课件约定：**g≥0 与 L=f−λg 与 λ≥0 必须配套使用**。',
      symbolWarn: '注意在既有等式又有不等式时，等式乘子（如 μ 或 ν）符号任意，只有不等式 g≥0 的乘子 λ 必须 ≥0。',
      widget: 'kktGeometry'
    },
    '108.2': {
      importance: '高频计算',
      prereqs: ['opt_lagrange'],
      why: '原问题很难直接解？通过把约束按乘子 λ≥0 融进目标函数并求下确界 q(λ)=infₓ L(x,λ)，得到的对偶函数永远是原问题最优值 p* 的一个**可靠下界**（弱对偶），在凸优化下二者甚至完全相等（强对偶）。',
      formulaBlocks: [
        { label: '拉格朗日对偶函数', tex: 'q(\\boldsymbol{\\lambda}) = \\inf_{\\mathbf{x}} L(\\mathbf{x}, \\boldsymbol{\\lambda}) \\quad (\\boldsymbol{\\lambda} \\ge 0)' },
        { label: '弱对偶定理', tex: 'd^* = \\max_{\\boldsymbol{\\lambda} \\ge 0} q(\\boldsymbol{\\lambda}) \\le p^*' }
      ],
      derivation: [
        { badge: '下界证明（两行）', text: '对任意可行点 x（满足 g(x)≥0）和任意非负乘子 λ≥0，乘积 λᵀg(x)≥0，因此 L(x,λ)=f(x)−λᵀg(x) ≤ f(x)。取全体 x 的下确界只会更小，故 q(λ) ≤ f(x)，再对可行 x 取下确界即得 q(λ) ≤ p*！' }
      ],
      examTemplate: [
        '写出 L(x,λ)=f(x)−λg(x)，固定 λ≥0 当常数，先对无约束变量 x 求极小（令 ∂L/∂x=0 解出 x(λ)）代回得 q(λ)（注意产生 −∞ 的 λ 区域要剔除出定义域）。',
        '构造对偶问题 max q(λ) s.t. λ≥0，求出最大对偶值 d*。',
        '若 d* 恰好等于某个已知可行点对应的原目标值，两者上下夹逼立刻宣告“强对偶成立，这就是全局最优值”！'
      ],
      pitfall: '求 q(λ)=infₓ L(x,λ) 时是对**全体 x**（不再受原约束 g≥0 限制！）取下确界；如果 L(x,λ) 关于 x 无下界，则该 λ 下 q(λ)=−∞。'
    },

    // ==================== 109 罚函数法 ====================
    '109.0': {
      importance: '高频计算',
      prereqs: ['calc_convex'],
      why: '把带约束的难题变成一串无约束极小化问题：允许点暂时跑到可行域外面，但只要敢违约就按罚因子 r 狠狠加罚金，随着 r→∞ 逼着解落回可行域里。',
      formulaBlocks: [
        { label: '外罚函数构造方法', tex: 'P_r(\\mathbf{x}) = f(\\mathbf{x}) + r \\left( \\sum_i h_i(\\mathbf{x})^2 + \\sum_j [\\min(0, g_j(\\mathbf{x}))]^2 \\right)' },
        { label: '收敛趋势', tex: 'r_k \\to +\\infty \\implies \\mathbf{x}(r_k) \\to \\mathbf{x}^*' }
      ],
      derivation: [
        { badge: '平衡拉锯', text: '每次求 min Pᵣ(x) 得到 x(r)，由于只有到可行域外才会让原目标更省钱但被罚项拉住，所以点列通常从**不可行域外部**逐渐逼近边界最优点。' }
      ],
      examTemplate: [
        '严格注意不等式 g(x)≥0 仅在违约时（g<0）才罚：即加上 [max(0, −g(x))]²，可行时罚项为 0！',
        '对固定 r 求 ∇Pᵣ(x)=0 解出解析表达 x(r)。',
        '令 r→∞ 取极限验证 x(r)→x*，说明逼近规律。'
      ],
      pitfall: '等式罚项是 h(x)²（可正可负偏离都要罚），而不等式 g(x)≥0 只能罚小于 0 的情况，绝对不能直接写 g(x)²！',
      widget: 'penaltyTrack'
    },
    '109.1': {
      importance: '高频计算',
      prereqs: ['calc_convex'],
      why: '外罚函数在迭代完成前给出的中间解全是不合法的（不可行），工程上很危险。内点法（障碍法）反其道而行之：始终在严格可行域 g(x)>0 内部游走，在边界筑起一堵趋向无穷高的“对数墙”，再把障碍权重 μ 逐渐降到 0。',
      formulaBlocks: [
        { label: '对数障碍函数', tex: 'B_\\mu(\\mathbf{x}) = f(\\mathbf{x}) - \\mu \\sum_j \\ln g_j(\\mathbf{x}) \\quad (g_j(\\mathbf{x}) > 0,\\; \\mu > 0)' },
        { label: '收敛趋势', tex: '\\mu_k \\to 0^+ \\implies \\mathbf{x}(\\mu_k) \\to \\mathbf{x}^*' }
      ],
      derivation: [
        { badge: '一堵无限高的墙', text: '当从内部逼近边界 g(x)→0⁺ 时，ln g(x)→−∞，因此 −μ ln g(x)→+∞，自动把迭代点弹回内部；随着权重 μ 逐渐变小，障碍墙变薄，允许点无限贴近最优边界点。' }
      ],
      examTemplate: [
        '确认问题只有不等式约束且内部严格非空（满足 g(x)>0）。',
        '写出对数障碍函数（或倒数障碍 ∑1/g），令梯度 ∇Bμ=0 并确保所选根落在严格可行域 g(x)>0 内。',
        '求极限 μ→0⁺ 检验是否收敛到原边界最优点。'
      ],
      pitfall: '注意对数障碍项前面是**减号 −μ ln g(x)**（因为 0<g<1 时 ln g 为负，负负得正才是高代价障碍），而且只能用来处理不等式约束，不能处理等式约束！',
      widget: 'penaltyTrack'
    },
    '109.2': {
      importance: '高频计算',
      prereqs: ['opt_lagrange'],
      why: '外罚函数想要精确解必须把罚系数 r 推向无穷大，这会导致海森矩阵极度病态。增广拉格朗日乘子法巧妙结合拉格朗日项与二次罚项，只靠有限大的 σ 配合不断更新乘子 λ，就能精确收敛！',
      formulaBlocks: [
        { label: '增广拉格朗日函数', tex: '\\Psi(\\mathbf{x}, \\lambda) = f(\\mathbf{x}) - \\lambda h(\\mathbf{x}) + \\frac{\\sigma}{2} h(\\mathbf{x})^2' },
        { label: '乘子更新式', tex: '\\lambda_{k+1} = \\lambda_k - \\sigma h(\\mathbf{x}_{k+1})' }
      ],
      derivation: [
        { badge: '为什么这样更新 λ', text: '极小点满足 ∇Ψ = ∇f − (λ−σh(x⁺))∇h = 0。对照真实最优点的拉格朗日驻点条件 ∇f − λ*∇h = 0，发现括号里的 λ − σh(x⁺) 天然就是下一轮对真实乘子 λ* 的更精准估计！' }
      ],
      examTemplate: [
        '固定当前乘子 λₖ 和给定正数 σ，最小化无约束函数 Ψ(x,λₖ) 求得本轮解 xₖ₊₁。',
        '代入约束函数算出偏差 h(xₖ₊₁)。',
        '按 λₖ₊₁ = λₖ − σh(xₖ₊₁) 更新乘子进入下一轮。'
      ],
      pitfall: '乘子更新的减号必须和 Ψ 里乘子项的减号严格配套！按本课件 L=f−λh 定义时，更新式是 λ⁺ = λ − σh(x⁺)（若按 f+λh 定义则为 +σh）。'
    },

    // ==================== 110 可行方向法 ====================
    '110.0': {
      importance: '概念理解',
      prereqs: ['calc_grad_hessian'],
      why: '当处在可行域边界上时，我们不能再随便沿负梯度走了（一脚就会踏出界外）。Zoutendijk 可行方向法的思路是：找出既满足当前有效边界不越界、又让目标函数能下降的“双赢方向”。',
      formulaBlocks: [
        { label: '可行方向条件', tex: '\\mathbf{a}_j^\\top \\mathbf{d} \\ge 0 \\quad (\\text{对所有当前取等的有效约束 } \\mathbf{a}_j^\\top \\mathbf{x} = b_j)' },
        { label: '下降方向条件', tex: '\\nabla f(\\mathbf{x})^\\top \\mathbf{d} < 0' }
      ],
      derivation: [
        { badge: '两套条件交集', text: '非有效约束（还有余量）只要步长小就不会立刻越界，不用管它；只需让所有正好卡住当前点的有效线性约束 aᵀ(x+αd) ≥ b ⇒ α aᵀd ≥ 0，同时保住 ∇fᵀd < 0。' }
      ],
      examTemplate: [
        '把当前点代入全部约束，挑出正好取等号的“有效约束”。',
        '列可行方向条件（如果是线性不等式 g(x)=aᵀx−b≥0 则要求 aᵀd≥0）及下降条件 ∇fᵀd<0。',
        '找一个同时满足两者的方向 d，再算沿该方向走不撞到对面其他边界的最大可行步长 α_max。'
      ],
      pitfall: '如果某个有效边界之外没有可行下降方向了，说明什么？由 Farkas 引理，这正好等价于该点已经满足 KKT 一阶最优性条件！'
    },
    '110.1': {
      importance: '高频计算',
      prereqs: ['la_quad_pd'],
      why: '针对线性约束，梯度投影法是最直观的做法：直接把自由自在的负梯度方向 −∇f 往允许走的子空间（例如有效等式交线）上做正交投影，把撞墙的那部分分量踢掉，留下沿墙滑行的最快分量！',
      formulaBlocks: [
        { label: '沿单向量 u 的投影', tex: '\\mathbf{d} = \\frac{\\mathbf{v}^\\top \\mathbf{u}}{\\mathbf{u}^\\top \\mathbf{u}} \\mathbf{u} \\quad (\\mathbf{v}=-\\nabla f)' },
        { label: '向子空间 Ax=0 投影', tex: '\\mathbf{d} = P (-\\nabla f), \\qquad P = I - A^\\top (A A^\\top)^{-1} A' }
      ],
      derivation: [
        { badge: '投影公式来源', text: '找满足 Ad=0 且离目标方向 v=−∇f 最近的方向 min ||d−v||² s.t. Ad=0，直接用等式拉格朗日乘子解出乘法矩阵即 P = I − Aᵀ(AAᵀ)⁻¹A。' }
      ],
      examTemplate: [
        '在 2D 单直线约束中，先写出约束法线方向或沿直线的一个切方向 u（满足 aᵀu=0）。',
        '算出无约束负梯度 v = −∇f(xₖ)。',
        '套用单向量投影公式 d = [(vᵀu)/(uᵀu)] u（或利用矩阵公式 I − a aᵀ/||a||²）算出投影方向 d，检验 Ad=0。'
      ],
      pitfall: '若投影算出来恰好 d=0，说明负梯度完全垂直于允许平面（即 ∇f 与约束法线共线），这时要看拉格朗日乘子是否能松开某个不等式约束，或已达最优！'
    },
    '110.2': {
      importance: '概念理解',
      prereqs: ['calc_chain'],
      why: '如有 m 个等式约束和 n 个变量，其实真正独立的自由变量只有 n−m 个！简约梯度法直接借等式把那 m 个“基变量”消掉，变成只对剩下 n−m 个“非基自由变量”求导，概念极其干脆。',
      formulaBlocks: [
        { label: '两变量简约示例', tex: 'x+y=b \\implies y=b-x, \\quad \\varphi(x)=f(x, b-x)' },
        { label: '简约梯度（链式法则）', tex: '\\varphi\'(x) = \\frac{\\partial f}{\\partial x} - \\frac{\\partial f}{\\partial y}' }
      ],
      derivation: [
        { badge: '隐函数链式求导', text: 'x 每增加 1 份，为了维持等式 y 就必须同时减少 1 份（dy/dx=−1），由链式法则综合变化率就是 ∂f/∂x · 1 + ∂f/∂y · (−1)。' }
      ],
      examTemplate: [
        '将变量拆成受等式决定的部分和自由变元 z。',
        '用链式法则（或矩阵形式 r = ∇_N f − Nᵀ(B⁻ᵀ∇_B f)）写出只关于自由变元的简约梯度。',
        '令自由方向沿简约梯度下降，并同步修正受约束变量保持等式成立。'
      ],
      pitfall: '消元后别忘了把被消去的变量原本的上下界（如 y≥0）翻译成对自由变量的范围限制！'
    },

    // ==================== 111 二次规划 ====================
    '111.0': {
      importance: '高频计算',
      prereqs: ['la_quad_pd'],
      why: '二次规划（QP）是目标为二次函数、约束全为线性的优化问题，在工程中极其常见，而且是下一章 SQP 的子问题引擎。零空间法是求解等式二次规划的经典代数途径。',
      formulaBlocks: [
        { label: '二次规划标准型', tex: '\\min \\frac{1}{2}\\mathbf{x}^\\top H\\mathbf{x} + \\mathbf{c}^\\top \\mathbf{x} \\quad \\text{s.t.} \\; A\\mathbf{x}=\\mathbf{b}' },
        { label: '零空间参数化', tex: '\\mathbf{x} = \\mathbf{x}_0 + Z\\mathbf{z}, \\quad \\text{其中 } A\\mathbf{x}_0=\\mathbf{b}, \\; AZ=0' }
      ],
      derivation: [
        { badge: '消去全部等式', text: '找任意一个可行特解 x₀，加上矩阵 A 零空间的一组基向量矩阵 Z 乘以任意自由向量 z，代入发现 A(x₀+Zz)=Ax₀+AZz=b+0=b，等式约束自动消失，直接化成关于 z 的无约束二次函数！' }
      ],
      examTemplate: [
        '找一个满足 Ax₀=b 的简单可行点 x₀，并求齐次方程 Az=0 的基础解系组成零空间矩阵 Z。',
        '把 x=x₀+Zz 代入原二次目标函数，化简为关于无约束变量 z 的二次型。',
        '直接对 z 求导令零解出 z*，代回 x*=x₀+Zz* 得出最优解。'
      ],
      pitfall: '一定要选一个**真正满足 Ax₀=b** 的可行起点 x₀；如果 x₀ 自己都不满足等式，加上零空间方向也救不回来。'
    },
    '111.1': {
      importance: '必考大题',
      prereqs: ['la_vec_deriv', 'opt_lagrange'],
      why: '为什么求解等式约束二次规划（QP）只需要解一个线性方程组？因为二次函数求导变一次线性式，线性约束求导是常数，一阶 KKT 条件拼起来天生就是个分块线性方程组！',
      formulaBlocks: [
        { label: '等式 QP 拉格朗日函数', tex: 'L(\\mathbf{x}, \\boldsymbol{\\lambda}) = \\frac{1}{2}\\mathbf{x}^\\top H\\mathbf{x} + \\mathbf{c}^\\top \\mathbf{x} - \\boldsymbol{\\lambda}^\\top (A\\mathbf{x}-\\mathbf{b})' },
        { label: 'KKT 联立线性系统', tex: '\\begin{bmatrix} H & -A^\\top \\\\ A & 0 \\end{bmatrix} \\begin{bmatrix} \\mathbf{x} \\\\ \\boldsymbol{\\lambda} \\end{bmatrix} = \\begin{bmatrix} -\\mathbf{c} \\\\ \\mathbf{b} \\end{bmatrix}' }
      ],
      derivation: [
        { badge: '求导即线性', text: '利用向量求导公式 ∇(½xᵀHx + cᵀx − λᵀ(Ax−b)) = Hx + c − Aᵀλ = 0，连同原等式 Ax = b，两个方程合起来直接写成标准线性方程组一次解出 x* 与 λ*。' }
      ],
      examTemplate: [
        '将二次目标对照 ½xᵀHx + cᵀx 读出对称矩阵 H（注意前面自带 ½，别忘乘 2 或除 2！）和线性项向量 c。',
        '写下 KKT 驻点方程 Hx − Aᵀλ = −c 与约束 Ax = b。',
        '用消元法联立解出 x* 和 λ*；若 H 在零空间正定（尤其 H 正定），则该解即为唯一全局最小点。'
      ],
      pitfall: '从普通代数式如 x²+2y² 读海森矩阵 H 时最容易把 2 算错！记住 ½xᵀHx 的对角元是二阶偏导数 ∂²f/∂xᵢ²：f=x²+2y² 对应的 H=diag(2, 4) 而不是 diag(1, 2)！'
    },
    '111.2': {
      importance: '必考大题',
      prereqs: ['opt_lagrange'],
      why: '当二次规划含有不等式约束（如盒子约束或斜边约束）时，不能直接解线性方程。有效集法的聪明之处在于：先猜当前贴着哪几条边（工作集 Wₖ），把它们暂当成等式解一个等式 QP 走一步；停下来算乘子，若发现哪条边不需要拉住就放开，若半路撞到新墙就把它加进工作集！',
      formulaBlocks: [
        { label: '当前步等式 QP', tex: '\\min \\frac{1}{2}\\mathbf{d}^\\top H\\mathbf{d} + \\mathbf{g}_k^\\top \\mathbf{d} \\quad \\text{s.t.} \\; \\mathbf{a}_i^\\top \\mathbf{d} = 0 \\; (i \\in \\mathcal{W}_k)' },
        { label: '最大可行步长', tex: '\\alpha_k = \\min\\left(1, \\; \\min_{j\\notin \\mathcal{W}_k,\\; \\mathbf{a}_j^\\top \\mathbf{d}_k < 0} \\frac{b_j - \\mathbf{a}_j^\\top \\mathbf{x}_k}{\\mathbf{a}_j^\\top \\mathbf{d}_k}\\right)' }
      ],
      derivation: [
        { badge: '工作集迭代闭环', text: '① 解当前工作集的位移 dₖ；② 若 dₖ=0 说明在这个平面上没路走了，赶紧算出工作集里每条边的乘子 λᵢ：全 ≥0 就符合 KKT 圆满收工，若有 λⱼ < 0 说明第 j 条边把我们往坏处拉了，踢出工作集释放自由度；③ 若 dₖ≠0，先看一步能不能走到 (α=1)，中途撞到某条工作集外的新约束就停在墙边并把它加入工作集！' }
      ],
      examTemplate: [
        '从可行点 x₀ 出发，把当前恰好取等号的一组线性约束放入工作集 W₀。',
        '按等式 QP 求出局部步长方向 dₖ（使目标下降且维持工作集边界 aᵢᵀd=0）。',
        '算截断步长 αₖ 防止穿墙；若 dₖ=0 则算乘子检查 KKT（全 ≥0 即最优，负乘子剔除对应最负约束）。'
      ],
      pitfall: '算乘子时一定要确认约束方向记号统一成 g(x)≥0 (即 aᵀx≥b)，此时 λ < 0 才代表可以移除该约束；记反号就刚好全盘弄反。'
    },

    // ==================== 112 序列二次规划法 ====================
    '112.0': {
      importance: '高频计算',
      prereqs: ['calc_taylor2', 'opt_lagrange'],
      why: '一般非线性约束问题（目标和约束都是弯曲的）很难直接求解。把牛顿法直接应用在 KKT 方程组上（称为牛顿–拉格朗日法），本质上就是把弯曲的约束线性化拉直，并把拉格朗日函数做二阶展开。',
      formulaBlocks: [
        { label: '约束一阶线性化', tex: 'h(\\mathbf{x}_k + \\mathbf{d}) \\approx h(\\mathbf{x}_k) + \\nabla h(\\mathbf{x}_k)^\\top \\mathbf{d} = 0' }
      ],
      derivation: [
        { badge: '拉直修正偏差', text: '即使当前点 xₖ 因为上一步弯了导致 h(xₖ)≠0，我们在拉直方程 h(xₖ)+∇hᵀd=0 里同时把偏差 −h(xₖ) 放进右端项，走一步 d 后会自动把点往真实曲线拉近！' }
      ],
      examTemplate: [
        '在当前点 xₖ 分别计算约束值 h(xₖ) 和约束梯度 ∇h(xₖ)。',
        '写出线性化方程 h(xₖ) + ∇h(xₖ)ᵀd = 0 并求出修正步 d。',
        '更新 xₖ₊₁ = xₖ + d 后，把新点代回原非线性约束 h(x) 检查误差是否确实大幅减小。'
      ],
      pitfall: '不要把约束梯度直接写成 ∇hᵀd=0 而丢掉常数项 h(xₖ)！只有当前点本身就在曲线上 (h(xₖ)=0) 时常数项才消失；在非线性问题迭代途中通常都不在曲线上。'
    },
    '112.1': {
      importance: '高频计算',
      prereqs: ['calc_taylor2', 'opt_lagrange'],
      why: '序列二次规划（SQP）是求解中小规模非线性约束优化公认收敛最快的王牌算法。它的每一步都极其规整：用二次模型近似拉格朗日函数，把所有等式与不等式约束全部一阶拉直，组成一个标准 QP 子问题解出搜索方向 dₖ！',
      formulaBlocks: [
        { label: 'SQP 二次规划子问题', tex: '\\min_{\\mathbf{d}} \\nabla f(\\mathbf{x}_k)^\\top \\mathbf{d} + \\frac{1}{2}\\mathbf{d}^\\top B_k \\mathbf{d}' },
        { label: '线性化约束', tex: 'h_i(\\mathbf{x}_k) + \\nabla h_i(\\mathbf{x}_k)^\\top \\mathbf{d} = 0, \\qquad g_j(\\mathbf{x}_k) + \\nabla g_j(\\mathbf{x}_k)^\\top \\mathbf{d} \\ge 0' }
      ],
      derivation: [
        { badge: '为什么这样拼装', text: '展开在当前点 (xₖ, λₖ) 的 KKT 方程做牛顿迭代，解出来的变量改变量 d 恰好等价于求解上面这个“目标为原梯度+拉格朗日海森近似 Bₖ、约束为一阶泰勒拉直”的标准二次规划子问题！顺便还能直接把 QP 的乘子作为下一轮的乘子估计。' }
      ],
      examTemplate: [
        '第一步：在当前点 xₖ 计算目标值、梯度 ∇f、各约束值及各自梯度（雅可比）。',
        '第二步：若题给了曲率阵 Bₖ（如 B=I 或 BFGS 更新值），拼出以位移 d 为未知数的 QP 子问题，注意把等式与不等式约束拉直并保留常数项 h(xₖ) 或 g(xₖ)。',
        '第三步：调用第 11 讲知识解出该 QP 子问题，得到方向 dₖ（必要时结合价值函数线搜索更新 xₖ₊₁ = xₖ + αdₖ）。'
      ],
      pitfall: 'QP 子问题的未知数是**增量位移 d**，不是 x！千万不要把求出来的 d 直接当成新点坐标，而要加回到原来的 xₖ 上。'
    },
    '112.2': {
      importance: '高频计算',
      prereqs: ['calc_convex'],
      why: '解出 SQP 方向 dₖ 后，步长 α 选多大才安全？光看原目标 f 下降不行（可能会严重偏离弯约束）；光看约束违约变小也不行（可能花费大增）。L₁ 价值函数把成本与违约绝对值绑在一张账单上，为线搜索提供唯一标尺！',
      formulaBlocks: [
        { label: 'L₁ 精确价值函数', tex: '\\phi_1(\\mathbf{x}) = f(\\mathbf{x}) + w \\left( \\sum_i |h_i(\\mathbf{x})| + \\sum_j \\max(0, -g_j(\\mathbf{x})) \\right)' }
      ],
      derivation: [
        { badge: '综合计分与精确罚', text: '把“原花费”和“乘上正权重 w 的约束违约大小”相加；只要权重 w 选得大于所有最优乘子的绝对值上限，原约束最优点恰好也是这个无约束价值函数的极小点，从而能放心地用线搜索比较步长好坏。' }
      ],
      examTemplate: [
        '看清题目给出的权重 w（有些教材写为 1/σ），算出试探点的原目标函数值 f(x)。',
        '对等式偏差取绝对值 |h(x)|，对不等式 g(x)≥0 仅当 g(x)<0 时计入偏差 |g(x)|（若 g(x)≥0 则偏差记 0）。',
        '计算综合分数 φ₁(x)=f(x)+w·总违约，只有新点综合分数显著低于起点才能接受该步长。'
      ],
      pitfall: '等式违约无论正负都要取**绝对值 |h(x)|**（例如 h=−0.3 的偏差大小是 +0.3，不是减去 0.3！）；另外如果不等式 g(x)≥0 已经满足（例如 g=+2），它的违约量是 0 而不是 2！'
    }
  });
})(window);
