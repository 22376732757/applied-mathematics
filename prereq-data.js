/* 考研旧知 5 分钟速醒库：覆盖概率论、高数微积分、线性代数与优化衔接 */
(function (global) {
  'use strict';

  const PREREQ = [
    {
      id: 'prob_moments',
      group: 'prob',
      groupName: '概率论',
      title: '期望线性性、方差与二阶矩转换',
      oneLiner: '求相关函数与复合泊松方差时，二阶矩和期望线性性几乎每题必用。',
      formulas: [
        { label: '期望线性性', tex: 'E[aX + bY + c] = aE[X] + bE[Y] + c', note: '无论 X 与 Y 是否独立，永远成立' },
        { label: '方差与二阶矩', tex: 'D[X] = E[X^2] - (E[X])^2 \\implies E[X^2] = D[X] + (E[X])^2' },
        { label: '独立乘积', tex: 'E[XY] = E[X]E[Y], \\quad D[aX \\pm bY] = a^2 D[X] + b^2 D[Y]', note: '需 X 与 Y 相互独立；注意减号平方后变加号' }
      ],
      microExample: '已知 $V \\sim N(0,1)$，求 $E[(2V+1)^2]$：先展开 $4V^2+4V+1$，再逐项取期望，得 $4E[V^2]+4E[V]+1 = 4(1+0^2)+0+1=5$。',
      pitfall: '求差值的方差 $D[X-Y]$ 时千万不要写成 $D[X]-D[Y]$！系数 $-1$ 平方后也是 $+1$。另外，复合泊松方差乘的是二阶矩 $E[Y^2]$ 而不是 $D[Y]$。',
      usedIn: '随机过程 第 1—3、6、8 章'
    },
    {
      id: 'prob_cond_exp',
      group: 'prob',
      groupName: '概率论',
      title: '全概率公式与全期望公式',
      oneLiner: '遇到“随机个数求和”或“两阶段随机试验”时，先固定一层随机变量再平均。',
      formulas: [
        { label: '全概率公式', tex: 'P(A) = \\sum_{i} P(B_i)P(A \\mid B_i)' },
        { label: '连续版全概率', tex: 'P(A) = \\int_{-\\infty}^{\\infty} P(A \\mid T=t) f_T(t)\\,dt' },
        { label: '全期望公式', tex: 'E[X] = E[E[X \\mid Y]]', note: '先假设 Y 已知求均值函数 g(Y)，再对 Y 求期望' }
      ],
      microExample: '某人服务时间 $T \\sim \\text{Exp}(\\mu)$，服务期间顾客按速率 $\\lambda$ 泊松到达。先固定 $T=t$，得 $E[N(T)\\mid T=t]=\\lambda t$；再对 $T$ 求平均，立得 $E[N(T)]=\\lambda E[T]=\\frac{\\lambda}{\\mu}$。',
      pitfall: '条件期望 $E[X\\mid Y]$ 本身是一个关于 $Y$ 的随机变量，外面再套一层 $E[\\cdot]$ 才变回常数。',
      usedIn: '随机过程 第 1、3、5 章'
    },
    {
      id: 'prob_discrete',
      group: 'prob',
      groupName: '概率论',
      title: '三大常用离散分布（二项、几何、泊松）',
      oneLiner: '记清各自描述的物理场景、分布律及核心数字特征（尤其是泊松分布的均值等于方差）。',
      formulas: [
        { label: '二项 Binomial(n,p)', tex: 'P\\{X=k\\}=C_n^k p^k(1-p)^{n-k}, \\quad E[X]=np, \\; D[X]=np(1-p)' },
        { label: '几何分布', tex: 'P\\{N=k\\}=p(1-p)^k \\; (k=0,1,\\dots) \\quad \\text{或} \\quad p(1-p)^{k-1} \\; (k\\ge 1)', note: '注意题目是从 0 次还是 1 次开始计数！' },
        { label: '泊松 Poisson(a)', tex: 'P\\{N=k\\}=\\frac{e^{-a}a^k}{k!}, \\quad E[N]=D[N]=a' }
      ],
      microExample: '若 $N\\sim\\text{Poisson}(3)$，则 $P\\{N\\ge 1\\}=1-P\\{N=0\\}=1-e^{-3}$，而 $E[N^2]=D[N]+(E[N])^2=3+9=12$。',
      pitfall: '在泊松过程里，参数 $a = \\lambda t$，很多题会故意给你“每小时 $\\lambda$”却问“半小时或第 2 分钟”，忘记乘区间长度 $t$ 是最高频丢分点。',
      usedIn: '随机过程 第 1、3、4、5 章'
    },
    {
      id: 'prob_continuous',
      group: 'prob',
      groupName: '概率论',
      title: '指数、正态与伽马（Erlang）分布',
      oneLiner: '指数分布是连续时间随机过程的心脏，靠“无记忆性”撑起泊松过程和连续时间马氏链。',
      formulas: [
        { label: '指数 Exp(λ)', tex: 'f(t)=\\lambda e^{-\\lambda t}\\;(t\\ge 0), \\quad P\\{T>t\\}=e^{-\\lambda t}, \\quad E[T]=\\frac{1}{\\lambda}, \\; D[T]=\\frac{1}{\\lambda^2}' },
        { label: '无记忆性', tex: 'P\\{T > s+t \\mid T > s\\} = P\\{T > t\\} = e^{-\\lambda t}' },
        { label: '正态 N(μ,σ²)', tex: 'f(x)=\\frac{1}{\\sqrt{2\\pi}\\sigma}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}, \\quad X=aZ+b\\sim N(a\\mu+b, a^2\\sigma^2)' },
        { label: '伽马/Erlang', tex: 'W_n=\\sum_{i=1}^n T_i \\sim \\Gamma(n,\\lambda), \\quad E[W_n]=\\frac{n}{\\lambda}, \\; D[W_n]=\\frac{n}{\\lambda^2}' }
      ],
      microExample: '机器故障速率 $\\lambda=2/\\text{h}$，若已连续工作 3 小时未坏，再坚持 0.5 小时不坏的概率仍是 $e^{-2\\times 0.5}=e^{-1}$。',
      pitfall: '正态线性变换 $X(t)=Vt+b$（$V\\sim N(0,1)$）的方差是 $t^2$，密度分母的标准差必须写 $|t|$（当 $t$ 可能为负时不能漏绝对值）。',
      usedIn: '随机过程 第 1—3、5—6 章'
    },
    {
      id: 'prob_cov',
      group: 'prob',
      groupName: '概率论',
      title: '协方差与相关函数的双线性展开',
      oneLiner: '求 $R(s,t)$ 和 $B(s,t)$ 本质上就是把多随机变量乘积当多项式拆开再逐项取期望。',
      formulas: [
        { label: '核心转换公式', tex: 'B(s,t) = \\text{Cov}(X(s), X(t)) = R(s,t) - m(s)m(t)' },
        { label: '双线性展开', tex: '\\text{Cov}\\left(\\sum_i a_i U_i, \\sum_j b_j V_j\\right) = \\sum_i \\sum_j a_i b_j \\text{Cov}(U_i, V_j)' },
        { label: '正交与独立', tex: 'U,V \\text{ 独立} \\implies \\text{Cov}(U,V)=0; \\quad \\text{零均值且独立} \\implies E[UV]=0' }
      ],
      microExample: '对差分 $Y(t)=X(t+1)-X(t)$ 求自协方差：$B_Y(s,t)=\\text{Cov}(X(s+1)-X(s), X(t+1)-X(t))$，按分配律直接拆成 4 项 $B_X$ 相加减。',
      pitfall: '别直接硬算 $E[(X(s)-m(s))(X(t)-m(t))]$！正确顺序永远是：先算 $m(t)=E[X(t)]$，再展开求 $R(s,t)=E[X(s)X(t)]$，最后减 $m(s)m(t)$ 得 $B(s,t)$。',
      usedIn: '随机过程 第 2、6、8 章'
    },
    {
      id: 'calc_taylor2',
      group: 'calc',
      groupName: '高数与微积分',
      title: '多元二阶泰勒展开（无约束优化总母公式）',
      oneLiner: '整个最优化算法前半本书（梯度法、牛顿法、拟牛顿法、信赖域）全是从这 1 条公式长出来的。',
      formulas: [
        { label: '一元展开', tex: 'f(x+d) \\approx f(x) + f\'(x)d + \\frac{1}{2}f\'\'(x)d^2' },
        { label: '多元展开', tex: 'f(\\mathbf{x}+\\mathbf{d}) \\approx f(\\mathbf{x}) + \\nabla f(\\mathbf{x})^\\top \\mathbf{d} + \\frac{1}{2}\\mathbf{d}^\\top \\nabla^2 f(\\mathbf{x}) \\mathbf{d}' }
      ],
      microExample: '当 $\\|\\mathbf{d}\\|$ 很小时，丢掉二阶项看一阶：$f(\\mathbf{x}+\\mathbf{d}) - f(\\mathbf{x}) \\approx \\nabla f(\\mathbf{x})^\\top \\mathbf{d}$，所以只要 $\\nabla f^\\top \\mathbf{d} < 0$ 就必为下降方向；若保留二阶项并对 $\\mathbf{d}$ 求导令零，就推出牛顿方程 $\\nabla^2 f(\\mathbf{x})\\mathbf{d} = -\\nabla f(\\mathbf{x})$。',
      pitfall: '注意二阶项前面有 $\\frac{1}{2}$！牛顿法和高斯–牛顿法推导时，二次项求导会把 $2$ 消掉，留下的系数刚好是 $1$。',
      usedIn: '优化基础 讲义 01、03、05、06、07、12'
    },
    {
      id: 'calc_grad_hessian',
      group: 'calc',
      groupName: '高数与微积分',
      title: '梯度、方向导数与海森矩阵',
      oneLiner: '梯度是一阶偏导排成的列向量，海森矩阵是二阶偏导排成的对称方阵。',
      formulas: [
        { label: '梯度列向量', tex: '\\nabla f(\\mathbf{x}) = \\begin{bmatrix} \\frac{\\partial f}{\\partial x_1} \\\\ \\vdots \\\\ \\frac{\\partial f}{\\partial x_n} \\end{bmatrix}' },
        { label: '海森矩阵', tex: '(\\nabla^2 f(\\mathbf{x}))_{ij} = \\frac{\\partial^2 f}{\\partial x_i \\partial x_j}' },
        { label: '下降方向判据', tex: '\\nabla f(\\mathbf{x})^\\top \\mathbf{d} < 0 \\iff \\mathbf{d} \\text{ 为下降方向}' }
      ],
      microExample: '设 $f(x,y)=x^2+3xy+2y^2$，则 $\\nabla f=(2x+3y, 3x+4y)^\\top$，海森矩阵 $G=\\begin{bmatrix} 2 & 3 \\\\ 3 & 4 \\end{bmatrix}$（注意混合偏导 $3$ 在 $(1,2)$ 和 $(2,1)$ 处对称）。',
      pitfall: '本课程约定梯度 $\\nabla f$ 是列向量，所以与方向 $\\mathbf{d}$ 做内积写成 $\\nabla f^\\top \\mathbf{d}$。另外混合偏导连续时海森矩阵一定对称。',
      usedIn: '优化基础 讲义 01—12 全程'
    },
    {
      id: 'calc_chain',
      group: 'calc',
      groupName: '高数与微积分',
      title: '多元复合求导与线搜索一维函数导数',
      oneLiner: '把多变量函数沿某条直线切片变成单变量函数 $\\phi(\\alpha)$，求导就是梯度点乘方向。',
      formulas: [
        { label: '沿线目标函数', tex: '\\phi(\\alpha) = f(\\mathbf{x}_k + \\alpha \\mathbf{d}_k)' },
        { label: '链式求导', tex: '\\phi\'(\\alpha) = \\nabla f(\\mathbf{x}_k + \\alpha \\mathbf{d}_k)^\\top \\mathbf{d}_k' },
        { label: '精确线搜索条件', tex: '\\phi\'(\\alpha_k) = \\nabla f(\\mathbf{x}_{k+1})^\\top \\mathbf{d}_k = 0', note: '新点梯度与当前搜索方向正交' }
      ],
      microExample: '求正定二次函数 $f(\\mathbf{x})=\\frac{1}{2}\\mathbf{x}^\\top G\\mathbf{x}+\\mathbf{c}^\\top\\mathbf{x}$ 的精确步长：$\\phi\'(\\alpha)=(\\mathbf{g}_k+\\alpha G\\mathbf{d}_k)^\\top\\mathbf{d}_k=0 \\implies \\alpha_k = -\\frac{\\mathbf{g}_k^\\top \\mathbf{d}_k}{\\mathbf{d}_k^\\top G\\mathbf{d}_k}$。',
      pitfall: '用最速下降法做精确线搜索时，相邻两步的梯度必定互相垂直（$\\mathbf{g}_{k+1}^\\top \\mathbf{g}_k = 0$），这就是它为什么走直角锯齿。',
      usedIn: '优化基础 讲义 02、03、04、10'
    },
    {
      id: 'calc_ode1',
      group: 'calc',
      groupName: '高数与微积分',
      title: '一阶线性常微分方程速解（连续时间马氏链必备）',
      oneLiner: '第 5 章求 $p_{ij}(t)$ 全是常系数一阶线性微分方程，背住特解公式十秒出答案。',
      formulas: [
        { label: '标准型', tex: 'y\'(t) + a y(t) = b \\quad (a \\ne 0)' },
        { label: '万能通解', tex: 'y(t) = \\frac{b}{a} + \\left(y(0) - \\frac{b}{a}\\right) e^{-at}' }
      ],
      microExample: '遇到 $p_0\'(t) = 3 - 5p_0(t)$ 且 $p_0(0)=1$：移项成 $p_0\'+5p_0=3$，即 $a=5, b=3$，稳态值 $\\frac{b}{a}=\\frac{3}{5}$，立得 $p_0(t)=\\frac{3}{5}+(1-\\frac{3}{5})e^{-5t}=\\frac{3}{5}+\\frac{2}{5}e^{-5t}$。',
      pitfall: '一定要看清等号左边是 $+ay$ 还是 $-ay$！移项后再套 $\\frac{b}{a}$；解完花 3 秒检验 $t=0$ 是否等于 $y(0)$ 以及 $t\\to\\infty$ 是否趋于稳态。',
      usedIn: '随机过程 第 5 章（向前/向后微分方程）'
    },
    {
      id: 'calc_integral',
      group: 'calc',
      groupName: '高数与微积分',
      title: 'Gamma 积分、换元与整周期积分技巧',
      oneLiner: '泊松过程、平稳过程和谱分析中的积分，90% 只用到这 4 个经典结论。',
      formulas: [
        { label: 'Gamma 积分', tex: '\\int_0^\\infty t^k e^{-at}\\,dt = \\frac{k!}{a^{k+1}} \\quad (a>0, \\; k=0,1,2,\\dots)' },
        { label: '指数余弦积分', tex: '\\int_0^\\infty e^{-at}\\cos(\\omega t)\\,dt = \\frac{a}{a^2+\\omega^2} \\quad (a>0)' },
        { label: '周期函数平移积分', tex: '\\int_{c}^{c+T} g(u)\\,du = \\int_0^T g(u)\\,du', note: '只要 g(u) 以 T 为周期，任意长度为 T 的区间积分相同' }
      ],
      microExample: '计算 $\\int_0^\\infty s^2 e^{-5s}ds$：套公式 $k=2, a=5$，直接写 $\\frac{2!}{5^3}=\\frac{2}{125}$，省去两次分部积分。',
      pitfall: '非齐次泊松第 3.11 题对变上限分布函数求导时，别忘了链式法则：$\\frac{d}{dt}[m(t)]^j e^{-m(t)}$ 必须乘出 $m\'(t)=\\lambda(t)$。',
      usedIn: '随机过程 第 2、3、6、7 章'
    },
    {
      id: 'calc_convex',
      group: 'calc',
      groupName: '高数与微积分',
      title: '凸集、凸函数判别与局部＝全局',
      oneLiner: '考试让你判断最优点是不是“唯一全局最小”，本质上就是在考二次可微凸函数判别。',
      formulas: [
        { label: '定义（弦在图上）', tex: 'f((1-t)\\mathbf{x}+t\\mathbf{y}) \\le (1-t)f(\\mathbf{x})+tf(\\mathbf{y}), \\quad \\forall t\\in[0,1]' },
        { label: '二阶判据', tex: '\\nabla^2 f(\\mathbf{x}) \\succeq 0 \\; (\\text{半正定}) \\implies f \\text{ 为凸函数}; \\quad \\succ 0 \\implies \\text{严格凸}' },
        { label: '最核心定理', tex: '\\text{可微凸函数在凸集上：满足一阶最优点条件} \\implies \\text{全局最小点}' }
      ],
      microExample: '检验 $f(x,y)=x^2+2xy+3y^2$ 是否严格凸：海森矩阵 $G=\\begin{bmatrix} 2 & 2 \\\\ 2 & 6 \\end{bmatrix}$，顺序主子式 $\\Delta_1=2>0, \\Delta_2=12-4=8>0$，正定故严格凸，驻点就是唯一全局最小点。',
      pitfall: '不仅目标函数要凸，约束区域也要是凸集！如果题目是非凸函数或非凸约束，满足 KKT 条件或 $\\nabla f=0$ 只是一个“候选点”。',
      usedIn: '优化基础 讲义 01、08、11'
    },
    {
      id: 'la_matmul',
      group: 'la',
      groupName: '线性代数',
      title: '矩阵乘法、行向量右乘与转移概率幂',
      oneLiner: '马尔可夫链默认把分布写成行向量，走一步就右乘一次 $P$。',
      formulas: [
        { label: '矩阵乘法元素', tex: '(AB)_{ij} = \\sum_k A_{ik} B_{kj}', note: 'A 的第 i 行点乘 B 的第 j 列' },
        { label: '分布推进公式', tex: '\\mathbf{p}(n) = \\mathbf{p}(0) P^n, \\quad \\mathbf{p}(n+1) = \\mathbf{p}(n) P' }
      ],
      microExample: '初始分布 $(0.4, 0.6)$ 乘以矩阵 $\\begin{bmatrix} 0.8 & 0.2 \\\\ 0.3 & 0.7 \\end{bmatrix}$：第 1 列 $0.4\\times 0.8+0.6\\times 0.3=0.50$，第 2 列 $0.4\\times 0.2+0.6\\times 0.7=0.50$，验证行和为 1。',
      pitfall: '行向量是**左乘在矩阵左边**（即 $\\mathbf{p}P$），切忌与列向量惯性搞混写成 $P\\mathbf{p}$！算完两步矩阵 $P^2$ 后顺手加一下每行，必须全等于 $1$。',
      usedIn: '随机过程 第 1、4 章'
    },
    {
      id: 'la_linsys',
      group: 'la',
      groupName: '线性代数',
      title: '平稳分布方程组（齐次方程 + 归一化）',
      oneLiner: '解 $\\pi P = \\pi$ 或 $\\pi Q = 0$ 时方程总有一个是多余的，必须用 $\\sum \\pi_i = 1$ 替换它。',
      formulas: [
        { label: '离散马氏链平稳', tex: '\\boldsymbol{\\pi} P = \\boldsymbol{\\pi} \\iff \\boldsymbol{\\pi}(P-I)=0, \\quad \\text{配合 } \\sum_i \\pi_i = 1' },
        { label: '连续马氏链平稳', tex: '\\boldsymbol{\\pi} Q = 0, \\quad \\text{配合 } \\sum_i \\pi_i = 1' }
      ],
      microExample: '求 $Q=\\begin{bmatrix} -2 & 2 \\\\ 3 & -3 \\end{bmatrix}$ 的平稳分布：按列乘得 $-2\\pi_0+3\\pi_1=0 \\implies \\pi_1=\\frac{2}{3}\\pi_0$，代入 $\\pi_0+\\pi_1=1$ 得 $\\pi=(\\frac{3}{5}, \\frac{2}{5})$。',
      pitfall: '算 $\\pi P = \\pi$ 是用行向量 $\\pi$ 乘 $P$ 的**每一列**（不是每一行！），即 $\\sum_i \\pi_i p_{ij} = \\pi_j$。',
      usedIn: '随机过程 第 4、5 章'
    },
    {
      id: 'la_vec_deriv',
      group: 'la',
      groupName: '线性代数',
      title: '向量与二次型的矩阵求导速查',
      oneLiner: '二次规划、高斯-牛顿、拟牛顿推导写得卡住，多半是因为忘了向量对自身求导规则。',
      formulas: [
        { label: '线性函数求导', tex: '\\nabla(\\mathbf{c}^\\top \\mathbf{x}) = \\mathbf{c}' },
        { label: '二次型求导', tex: '\\nabla\\left(\\frac{1}{2}\\mathbf{x}^\\top H \\mathbf{x}\\right) = H\\mathbf{x}', note: '当 H 为对称矩阵时；若不对称则为 (H+Hᵀ)x/2' },
        { label: '二次残差展开', tex: '\\nabla\\left(\\frac{1}{2}\\|A\\mathbf{x}-\\mathbf{b}\\|^2\\right) = A^\\top(A\\mathbf{x}-\\mathbf{b})' }
      ],
      microExample: '在二次规划 $\\min \\frac{1}{2}\\mathbf{x}^\\top H\\mathbf{x}+\\mathbf{c}^\\top\\mathbf{x}$ 满足 $A\\mathbf{x}=\\mathbf{b}$ 中，拉格朗日函数 $L=\\frac{1}{2}\\mathbf{x}^\\top H\\mathbf{x}+\\mathbf{c}^\\top\\mathbf{x}-\\boldsymbol{\\lambda}^\\top(A\\mathbf{x}-\\mathbf{b})$ 对 $\\mathbf{x}$ 求梯度立得 $H\\mathbf{x}+\\mathbf{c}-A^\\top\\boldsymbol{\\lambda}=0$。',
      pitfall: '注意 $\\boldsymbol{\\lambda}^\\top A\\mathbf{x} = (A^\\top\\boldsymbol{\\lambda})^\\top \\mathbf{x}$，因此它对 $\\mathbf{x}$ 求梯度会出现转置 $A^\\top\\boldsymbol{\\lambda}$。',
      usedIn: '优化基础 讲义 03—08、11—12'
    },
    {
      id: 'la_quad_pd',
      group: 'la',
      groupName: '线性代数',
      title: '对称正定矩阵、零空间与正交投影',
      oneLiner: '正定矩阵确保二次曲面像“开口朝上的碗”，零空间则是约束允许自由移动的方向集合。',
      formulas: [
        { label: '正定判别法', tex: 'A=A^\\top \\text{ 正定} \\iff \\text{顺序主子式全} > 0 \\iff \\text{特征值全} > 0' },
        { label: '零空间 Null(A)', tex: '\\mathcal{N}(A) = \\{\\mathbf{z} : A\\mathbf{z}=0\\}', note: '若 Ax₀=b 且 Az=0，则 A(x₀+z)=b 仍满足约束' },
        { label: '向方向 u 投影', tex: '\\text{proj}_{\\mathbf{u}}(\\mathbf{v}) = \\frac{\\mathbf{v}^\\top \\mathbf{u}}{\\mathbf{u}^\\top \\mathbf{u}}\\mathbf{u}' }
      ],
      microExample: '对于约束 $2x+y=4$，系数矩阵 $A=[2, 1]$，只要 $2z_1+z_2=0$ 就不会破坏等式，所以零空间基向量可取 $\\mathbf{z}=(1, -2)^\\top$。',
      pitfall: '牛顿方向 $\\mathbf{d}=-G^{-1}\\mathbf{g}$ 只有在海森矩阵 $G$ **正定**时才能保证 $\\mathbf{g}^\\top\\mathbf{d}=-\\mathbf{g}^\\top G^{-1}\\mathbf{g}<0$（即一定是下降方向）；若 $G$ 不定，牛顿步可能朝极大值或鞍点走！',
      usedIn: '优化基础 讲义 03、04、05、10、11'
    },
    {
      id: 'opt_lagrange',
      group: 'calc',
      groupName: '高数与优化衔接',
      title: '从考研拉格朗日乘子法到 KKT 条件',
      oneLiner: '考研只学过等式约束，再加上“不等式边界的推力不能反向”就是 KKT 条件。',
      formulas: [
        { label: '等式拉格朗日', tex: 'L(\\mathbf{x},\\lambda)=f(\\mathbf{x})-\\lambda h(\\mathbf{x}), \\quad \\nabla f = \\lambda \\nabla h, \\; h=0' },
        { label: '不等式 KKT (g≥0)', tex: 'L=f-\\lambda g, \\quad \\nabla f = \\lambda \\nabla g, \\quad g\\ge 0, \\; \\lambda \\ge 0, \\; \\lambda g = 0' }
      ],
      microExample: '本课件统一把不等式写成 $g(\\mathbf{x})\\ge 0$ 且 $L=f-\\lambda g$，因此要求乘子 $\\lambda \\ge 0$。当严格在内部 ($g>0$) 时，边界没卡住你，互补松弛 $\\lambda g=0$ 强制 $\\lambda=0$，退化回无约束 $\\nabla f=0$。',
      pitfall: '不同教材对 $g(\\mathbf{x})$ 的符号（$\\le 0$ 还是 $\\ge 0$）和 $L=f-\\lambda g$ 还是 $f+\\lambda g$ 约定不同！**考试务必按老师课件的 $g\\ge 0, L=f-\\lambda g, \\lambda\\ge 0$ 保持内部一致。**',
      usedIn: '优化基础 讲义 08、09、11、12'
    }
  ];

  const PREREQ_MAP = {};
  for (const item of PREREQ) {
    PREREQ_MAP[item.id] = item;
  }

  global.PREREQ = PREREQ;
  global.PREREQ_MAP = PREREQ_MAP;
})(window);
