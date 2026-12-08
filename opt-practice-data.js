/* 优化基础（讲义 01—12）期末经典手算大题练习库 */
(function (global) {
  'use strict';

  global.OPT_PRACTICE = {
    101: {
      points: {
        convex: {
          t: '海森矩阵正定性与全局最优',
          b: '二阶可微函数在全空间上凸的充要条件是海森矩阵处处半正定；若海森矩阵正定（所有顺序主子式严格大于 0），则函数严格凸，任何满足 $\\nabla f(\\mathbf{x}^*)=0$ 的驻点必为唯一全局最小点。'
        }
      },
      questions: [
        {
          id: '101.1',
          stars: 2,
          points: ['convex'],
          stem: '设二元目标函数为 $f(x,y) = x^2 + 2xy + 3y^2 - 4x - 2y$，试用梯度与海森矩阵分析其凸性并求无约束全局极小点与极小值。',
          parts: [
            {
              lab: '(1)',
              ask: '求在点 $(1,1)^\\top$ 处的梯度与函数的海森矩阵，并判断是否严格凸。',
              linkedLesson: 1,
              point: 'convex',
              answer: '$\\nabla f(1,1)=(0,6)^\\top$，海森矩阵 $G=\\begin{bmatrix}2 & 2\\\\ 2 & 6\\end{bmatrix}$ 正定，故 $f$ 严格凸。',
              steps: [
                '分别对 $x,y$ 求一阶偏导：$\\frac{\\partial f}{\\partial x}=2x+2y-4$，$\\frac{\\partial f}{\\partial y}=2x+6y-2$。',
                '代入 $(1,1)$ 得梯度 $\\nabla f(1,1)=(2+2-4,\\; 2+6-2)^\\top=(0,6)^\\top$。',
                '再求二阶偏导组成海森矩阵：$G=\\nabla^2 f=\\begin{bmatrix}2 & 2\\\\ 2 & 6\\end{bmatrix}$。',
                '计算顺序主子式：$\\Delta_1 = 2 > 0$，$\\Delta_2 = 2\\times 6 - 2\\times 2 = 8 > 0$，故 $G$ 处处对称正定，$f$ 为严格凸函数。'
              ]
            },
            {
              lab: '(2)',
              ask: '求该函数的唯一全局最小点 $\\mathbf{x}^*$ 与最小值 $f(\\mathbf{x}^*)$。',
              linkedLesson: 2,
              point: 'convex',
              answer: '全局最小点 $\\mathbf{x}^*=(\\frac{5}{2}, -\\frac{1}{2})^\\top$，最小值 $f(\\mathbf{x}^*)=-\\frac{9}{2}$。',
              steps: [
                '令梯度为零：$\\begin{cases}2x+2y-4=0 \\\\ 2x+6y-2=0\\end{cases}$。',
                '两式相减得 $4y+2=0 \\implies y=-\\frac{1}{2}$；代回第一式得 $x=2-y=\\frac{5}{2}$。',
                '因为函数严格凸，该驻点即为唯一全局最小点 $\\mathbf{x}^*=(\\frac{5}{2}, -\\frac{1}{2})^\\top$。',
                '代回目标函数：$f(\\frac{5}{2},-\\frac{1}{2})=\\frac{25}{4}-\\frac{5}{2}+\\frac{3}{4}-10+1=-\\frac{9}{2}$。'
              ]
            }
          ]
        }
      ]
    },
    102: {
      points: {
        linesearch: {
          t: '精确线搜索与 Armijo 准则对比',
          b: '正定二次函数沿方向 $\\mathbf{d}_k$ 的精确步长有闭式解 $\\alpha_k = -\\frac{\\mathbf{g}_k^\\top \\mathbf{d}_k}{\\mathbf{d}_k^\\top G\\mathbf{d}_k}$。实际非精确回溯则用 $f(\\mathbf{x}_k+\\alpha\\mathbf{d}_k)\\le f(\\mathbf{x}_k)+\\sigma\\alpha\\mathbf{g}_k^\\top\\mathbf{d}_k$ 控制每步至少获得充分下降。'
        }
      },
      questions: [
        {
          id: '102.1',
          stars: 2,
          points: ['linesearch'],
          stem: '设 $f(x,y)=x^2+2y^2$，当前点 $\\mathbf{x}_0=(2,1)^\\top$，搜索方向取负梯度 $\\mathbf{d}_0=(-4,-4)^\\top$。求精确线搜索步长 $\\alpha_0$ 与新点 $\\mathbf{x}_1$。',
          parts: [
            {
              lab: '求解',
              ask: '分别用一元化简法和闭式公式计算 $\\alpha_0$ 并验证正交性。',
              linkedLesson: 0,
              point: 'linesearch',
              answer: '$\\alpha_0=\\frac{1}{3}$，$\\mathbf{x}_1=(\\frac{2}{3}, -\\frac{1}{3})^\\top$。',
              steps: [
                '写出沿线位置：$\\mathbf{x}_0+\\alpha\\mathbf{d}_0=(2-4\\alpha,\\; 1-4\\alpha)^\\top$。',
                '代入目标函数：$\\phi(\\alpha)=(2-4\\alpha)^2+2(1-4\\alpha)^2 = 48\\alpha^2-32\\alpha+6$。',
                '求导令零：$\\phi\'(\\alpha)=96\\alpha-32=0 \\implies \\alpha_0=\\frac{1}{3}$。（闭式公式验证：$-\\frac{(4,4)(-4,-4)^\\top}{(-4,-4)\\text{diag}(2,4)(-4,-4)^\\top}=\\frac{32}{96}=\\frac{1}{3}$）。',
                '计算新点 $\\mathbf{x}_1=(2-\\frac{4}{3},\\; 1-\\frac{4}{3})^\\top=(\\frac{2}{3}, -\\frac{1}{3})^\\top$；新梯度 $\\mathbf{g}_1=(\\frac{4}{3}, -\\frac{4}{3})^\\top$ 满足 $\\mathbf{g}_1^\\top\\mathbf{d}_0=0$。'
              ]
            }
          ]
        },
        {
          id: '102.2',
          stars: 2,
          points: ['linesearch'],
          stem: '设 $f(x,y)=x^2+y^2$，在 $\\mathbf{x}_0=(2,2)^\\top$ 处沿方向 $\\mathbf{d}=(-6,-6)^\\top$ 做 Armijo 回溯线搜索（取 $\\sigma=0.2$，初始步长 $\\alpha=1$，缩减因子 $\\rho=0.5$）。',
          parts: [
            {
              lab: '求解',
              ask: '逐轮验证 Armijo 条件，找出最终被接受的步长 $\\alpha$。',
              linkedLesson: 2,
              point: 'linesearch',
              answer: '$\\alpha=1$ 未通过，$\\alpha=0.5$ 通过并被接受。',
              steps: [
                '算起点信息：$f(\\mathbf{x}_0)=2^2+2^2=8$，梯度 $\\mathbf{g}_0=(4,4)^\\top$，初始斜率 $\\mathbf{g}_0^\\top\\mathbf{d}=4(-6)+4(-6)=-48 < 0$。',
                '第一轮试 $\\alpha=1$：新位置 $(-4,-4)^\\top$，真实函数值 $f=32$；Armijo 门槛为 $8+0.2\\times 1\\times(-48)=-1.6$。因为 $32 > -1.6$，步长太大被拒绝。',
                '第二轮回溯试 $\\alpha=0.5$：新位置 $(2,2)^\\top+0.5(-6,-6)^\\top=(-1,-1)^\\top$，真实函数值 $f=2$；重新算门槛为 $8+0.2\\times 0.5\\times(-48)=3.2$。',
                '此时 $2 \\le 3.2$ 成立，满足 Armijo 充分下降条件，接受 $\\alpha=0.5$。'
              ]
            }
          ]
        }
      ]
    },
    103: {
      points: {
        sd_newton: {
          t: '最速下降法与牛顿法对比',
          b: '最速下降法 $\\mathbf{d}_k=-\\mathbf{g}_k$ 仅用一阶信息，在扁椭圆等高线走直角锯齿；牛顿法解 $G_k\\mathbf{d}_k=-\\mathbf{g}_k$ 利用了海森曲率矩阵，当 $G_k$ 正定时保证下降且对二次函数一步收敛。若 $G_k$ 不正定，纯牛顿步可能变为上升方向，需修正 $G_k+\\mu I$。'
        }
      },
      questions: [
        {
          id: '103.1',
          stars: 3,
          points: ['sd_newton'],
          stem: '设 $f(x,y)=\\frac{1}{2}(x^2+4y^2)$，起点 $\\mathbf{x}_0=(2,1)^\\top$。',
          parts: [
            {
              lab: '(1)',
              ask: '用精确线搜索的最速下降法手算迭代 2 步，写出 $\\mathbf{x}_1$ 与 $\\mathbf{x}_2$。',
              linkedLesson: 0,
              point: 'sd_newton',
              answer: '$\\mathbf{x}_1=(\\frac{24}{17}, -\\frac{3}{17})^\\top$，$\\mathbf{x}_2=(\\frac{9}{17}, \\frac{9}{34})^\\top$。',
              steps: [
                '目标海森矩阵 $G=\\begin{bmatrix}1&0\\\\0&4\\end{bmatrix}$，梯度 $\\mathbf{g}(x,y)=(x,4y)^\\top$。',
                '第 1 步：$\\mathbf{g}_0=(2,4)^\\top$，$\\mathbf{d}_0=-\\mathbf{g}_0=(-2,-4)^\\top$。精确步长 $\\alpha_0=\\frac{\\mathbf{g}_0^\\top\\mathbf{g}_0}{\\mathbf{g}_0^\\top G\\mathbf{g}_0}=\\frac{4+16}{1\\times 4+4\\times 16}=\\frac{20}{68}=\\frac{5}{17}$。',
                '更新 $\\mathbf{x}_1=(2,1)^\\top-\\frac{5}{17}(2,4)^\\top=(\\frac{24}{17}, -\\frac{3}{17})^\\top$。',
                '第 2 步：新梯度 $\\mathbf{g}_1=(\\frac{24}{17}, -\\frac{12}{17})^\\top$，$\\mathbf{d}_1=-\\mathbf{g}_1$。精确步长 $\\alpha_1=\\frac{24^2+12^2}{1\\times 24^2+4\\times 12^2}=\\frac{720}{1152}=\\frac{5}{8}$。',
                '更新 $\\mathbf{x}_2=(\\frac{24}{17}, -\\frac{3}{17})^\\top-\\frac{5}{8}(\\frac{24}{17}, -\\frac{12}{17})^\\top=(\\frac{9}{17}, \\frac{9}{34})^\\top$。'
              ]
            },
            {
              lab: '(2)',
              ask: '从同一起点 $\\mathbf{x}_0=(2,1)^\\top$ 出发用牛顿法迭代 1 步，看结果有何不同？',
              linkedLesson: 1,
              point: 'sd_newton',
              answer: '牛顿法仅 1 步直接得到精确极小点 $(0,0)^\\top$。',
              steps: [
                '解牛顿方程 $G\\mathbf{d}^N=-\\mathbf{g}_0$，即 $\\begin{bmatrix}1&0\\\\0&4\\end{bmatrix}\\begin{bmatrix}d_1\\\\d_2\\end{bmatrix}=\\begin{bmatrix}-2\\\\-4\\end{bmatrix}$。',
                '立即解得 $\\mathbf{d}^N=(-2,-1)^\\top$。',
                '更新 $\\mathbf{x}_1=\\mathbf{x}_0+\\mathbf{d}^N=(2,1)^\\top+(-2,-1)^\\top=(0,0)^\\top$，由于原函数就是正定二次函数，一步直达全球最低点！'
              ]
            }
          ]
        },
        {
          id: '103.2',
          stars: 2,
          points: ['sd_newton'],
          stem: '设非凸函数 $f(x,y)=x^3-3x+y^2$，考察起点 $\\mathbf{x}_0=(-0.5, 0.2)^\\top$。试检验纯牛顿步是否为下降方向；若不是，试用修正海森 $B=G+4I$ 计算一步阻尼修正牛顿方向。',
          parts: [
            {
              lab: '求解',
              ask: '算纯牛顿方向验证 $\\mathbf{g}_0^\\top\\mathbf{d}^N$，再求修正牛顿方向。',
              linkedLesson: 2,
              point: 'sd_newton',
              answer: '纯牛顿步 $\\mathbf{d}^N=(-0.75,-0.2)^\\top$ 使得 $\\mathbf{g}_0^\\top\\mathbf{d}^N=+1.6075>0$（上升！）；修正后 $B=\\text{diag}(1,6)$ 给出下降方向 $(2.25, -\\frac{1}{15})^\\top$。',
              steps: [
                '计算梯度与海森：$\\mathbf{g}(x,y)=(3x^2-3,\\; 2y)^\\top$，$G(x,y)=\\begin{bmatrix}6x&0\\\\0&2\\end{bmatrix}$。',
                '代入 $\\mathbf{x}_0=(-0.5, 0.2)^\\top$：$\\mathbf{g}_0=(-2.25,\\; 0.4)^\\top$，$G_0=\\begin{bmatrix}-3&0\\\\0&2\\end{bmatrix}$（不定矩阵）。',
                '解纯牛顿方程得 $\\mathbf{d}^N=(-0.75, -0.2)^\\top$，检验内积 $\\mathbf{g}_0^\\top\\mathbf{d}^N=(-2.25)(-0.75)+0.4(-0.2)=1.6075>0$，竟是上升方向！',
                '加入修正项取 $B=G_0+4I=\\begin{bmatrix}1&0\\\\0&6\\end{bmatrix}\\succ 0$，解 $B\\mathbf{d}=-\\mathbf{g}_0$ 得 $\\mathbf{d}=(2.25, -\\frac{1}{15})^\\top$，此时 $\\mathbf{g}_0^\\top\\mathbf{d}<0$ 恢复下降性。'
              ]
            }
          ]
        }
      ]
    },
    104: {
      points: {
        cg: {
          t: 'FR 共轭梯度法标准手算流程',
          b: '第 0 步沿负梯度 $\\mathbf{d}_0=-\\mathbf{g}_0$；第 $k+1$ 步算 $\\beta_k=\\frac{\\|\\mathbf{g}_{k+1}\\|^2}{\\|\\mathbf{g}_k\\|^2}$ 并取 $\\mathbf{d}_{k+1}=-\\mathbf{g}_{k+1}+\\beta_k\\mathbf{d}_k$。对于二维正定二次函数，精确线搜索下第 2 步必达极小点，且 $\\mathbf{d}_1^\\top G\\mathbf{d}_0=0$。'
        }
      },
      questions: [
        {
          id: '104.1',
          stars: 3,
          points: ['cg'],
          stem: '试用 Fletcher–Reeves (FR) 共轭梯度法求正定二次函数 $f(x,y)=x^2+2y^2-2xy-2y$ 的极小点，取初始点 $\\mathbf{x}_0=(0,0)^\\top$。',
          parts: [
            {
              lab: '求解',
              ask: '手算完整迭代过程直到收敛，并在途中检验两方向关于 $G$ 共轭。',
              linkedLesson: 1,
              point: 'cg',
              answer: '两步精确到达全局极小点 $\\mathbf{x}_2=(1,1)^\\top$。',
              steps: [
                '先写梯度与海森：$\\mathbf{g}(x,y)=(2x-2y,\\; 4y-2x-2)^\\top$，$G=\\begin{bmatrix}2 & -2\\\\ -2 & 4\\end{bmatrix}$（正定）。',
                '第 0 步：$\\mathbf{g}_0=(0,-2)^\\top$，取 $\\mathbf{d}_0=-\\mathbf{g}_0=(0,2)^\\top$。精确步长 $\\alpha_0=-\\frac{\\mathbf{g}_0^\\top\\mathbf{d}_0}{\\mathbf{d}_0^\\top G\\mathbf{d}_0}=-\\frac{-4}{16}=\\frac{1}{4}$。',
                '更新 $\\mathbf{x}_1=(0,0)^\\top+\\frac{1}{4}(0,2)^\\top=(0,\\frac{1}{2})^\\top$，新梯度 $\\mathbf{g}_1=(-1,0)^\\top$（顺手自检：$\\mathbf{g}_1^\\top\\mathbf{d}_0=0$ ✓）。',
                '第 1 步：算组合系数 $\\beta_0=\\frac{\\|\\mathbf{g}_1\\|^2}{\\|\\mathbf{g}_0\\|^2}=\\frac{1}{4}$，得 $\\mathbf{d}_1=-\\mathbf{g}_1+\\beta_0\\mathbf{d}_0=(1,0)^\\top+\\frac{1}{4}(0,2)^\\top=(1,\\frac{1}{2})^\\top$。（共轭自检：$\\mathbf{d}_1^\\top G\\mathbf{d}_0=(1,\\frac{1}{2})(-4,8)^\\top=0$ ✓）。',
                '算第二步步长：$G\\mathbf{d}_1=(1,0)^\\top$，$\\mathbf{d}_1^\\top G\\mathbf{d}_1=1$，$\\mathbf{g}_1^\\top\\mathbf{d}_1=-1$，故 $\\alpha_1=1$。',
                '更新 $\\mathbf{x}_2=(0,\\frac{1}{2})^\\top+1\\cdot(1,\\frac{1}{2})^\\top=(1,1)^\\top$。检验 $\\mathbf{g}_2=(0,0)^\\top$，算法 2 步精确收敛！'
              ]
            }
          ]
        }
      ]
    },
    105: {
      points: {
        qn: {
          t: 'BFGS 与 DFP 秩 2 拟牛顿更新',
          b: '记住“B 配 s（BFGS 更新近似海森）、H 配 y（DFP 更新近似逆海森）”。计算完立刻左乘或右乘检验拟牛顿方程 $B_1\\mathbf{s}_0=\\mathbf{y}_0$ 或 $H_1\\mathbf{y}_0=\\mathbf{s}_0$。'
        }
      },
      questions: [
        {
          id: '105.1',
          stars: 3,
          points: ['qn'],
          stem: '在拟牛顿迭代第 0 步中，初设曲率近似 $B_0=I$（及逆曲率 $H_0=I$），走完一步测得位移 $\\mathbf{s}_0=(1,1)^\\top$，梯度差 $\\mathbf{y}_0=(3,1)^\\top$。',
          parts: [
            {
              lab: '(1)',
              ask: '按 BFGS 公式计算 $B_1$，并验算 $B_1\\mathbf{s}_0=\\mathbf{y}_0$。',
              linkedLesson: 1,
              point: 'qn',
              answer: '$B_1=\\begin{bmatrix}2.75 & 0.25\\\\ 0.25 & 0.75\\end{bmatrix}$。',
              steps: [
                '先检曲率条件 $\\mathbf{s}_0^\\top\\mathbf{y}_0=1\\times 3+1\\times 1=4>0$，保证正定遗传性。',
                '算向量 $B_0\\mathbf{s}_0=(1,1)^\\top$，分母 $\\mathbf{s}_0^\\top B_0\\mathbf{s}_0=2$；外积 $(B_0\\mathbf{s}_0)(B_0\\mathbf{s}_0)^\\top=\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}$，外积 $\\mathbf{y}_0\\mathbf{y}_0^\\top=\\begin{bmatrix}9&3\\\\3&1\\end{bmatrix}$。',
                '代入 BFGS：$B_1=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}-\\frac{1}{2}\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}+\\frac{1}{4}\\begin{bmatrix}9&3\\\\3&1\\end{bmatrix}=\\begin{bmatrix}2.75 & 0.25\\\\ 0.25 & 0.75\\end{bmatrix}$。',
                '验算拟牛顿方程：$B_1\\mathbf{s}_0=(2.75+0.25,\\; 0.25+0.75)^\\top=(3,1)^\\top=\\mathbf{y}_0$ ✓。'
              ]
            },
            {
              lab: '(2)',
              ask: '用同一组 $(\\mathbf{s}_0,\\mathbf{y}_0)$ 按 DFP 公式计算 $H_1$，并验算 $H_1\\mathbf{y}_0=\\mathbf{s}_0$。',
              linkedLesson: 2,
              point: 'qn',
              answer: '$H_1=\\begin{bmatrix}0.35 & -0.05\\\\ -0.05 & 1.15\\end{bmatrix}$。',
              steps: [
                '算向量 $H_0\\mathbf{y}_0=(3,1)^\\top$，分母 $\\mathbf{y}_0^\\top H_0\\mathbf{y}_0=9+1=10$，分母 $\\mathbf{s}_0^\\top\\mathbf{y}_0=4$。',
                '代入 DFP：$H_1=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}-\\frac{1}{10}\\begin{bmatrix}9&3\\\\3&1\\end{bmatrix}+\\frac{1}{4}\\begin{bmatrix}1&1\\\\1&1\\end{bmatrix}=\\begin{bmatrix}0.35 & -0.05\\\\ -0.05 & 1.15\\end{bmatrix}$。',
                '验算：$H_1\\mathbf{y}_0=(0.35\\times 3-0.05,\\; -0.05\\times 3+1.15)^\\top=(1,1)^\\top=\\mathbf{s}_0$ ✓。'
              ]
            }
          ]
        }
      ]
    },
    106: {
      points: {
        tr: {
          t: '柯西点与信赖域半径动态调整',
          b: '比值 $r_k=\\Delta f_k/\\Delta q_k$ 衡量局部模型对真实函数的贴合程度：太小则拒绝步长并缩半径，很大且走满半径边界时扩大下一轮半径。'
        }
      },
      questions: [
        {
          id: '106.1',
          stars: 2,
          points: ['tr'],
          stem: '在信赖域迭代第 $k$ 步，已知 $f(\\mathbf{x}_k)=10$，梯度 $\\mathbf{g}_k=(-2,0)^\\top$，模型矩阵 $B_k=\\begin{bmatrix}1&0\\\\0&4\\end{bmatrix}$，信赖域半径 $\\Delta_k=1$。',
          parts: [
            {
              lab: '(1)',
              ask: '求该子问题的柯西点位移 $\\mathbf{d}_k^C$ 及模型预测下降量 $\\Delta q_k$。',
              linkedLesson: 2,
              point: 'tr',
              answer: '$\\mathbf{d}_k^C=(1,0)^\\top$，$\\Delta q_k=1.5$。',
              steps: [
                '局部二次模型为 $q_k(\\mathbf{d})=\\mathbf{g}_k^\\top\\mathbf{d}+\\frac{1}{2}\\mathbf{d}^\\top B_k\\mathbf{d}=-2d_1+\\frac{1}{2}(d_1^2+4d_2^2)$。',
                '沿负梯度方向取 $\\mathbf{d}=-t\\mathbf{g}_k=(2t,0)^\\top$（$t\\ge 0$），半径限制要求 $2t \\le 1 \\implies t\\in[0, 0.5]$。',
                '代入模型得 $\\psi(t)=q_k(-t\\mathbf{g}_k)=-4t+2t^2=2(t-1)^2-2$。对称轴 $t=1$ 在右端外侧，故 $[0, 0.5]$ 最小值取在 $t_k=0.5$。',
                '得柯西点 $\\mathbf{d}_k^C=(1,0)^\\top$，模型预测下降 $\\Delta q_k=q_k(0)-q_k(1,0)=0-(-2+0.5)=1.5$。'
              ]
            },
            {
              lab: '(2)',
              ask: '若算得试探点真实目标值 $f(\\mathbf{x}_k+\\mathbf{d}_k^C)=7.2$，计算下降比值 $r_k$ 并按标准规则（阈值 $0.25$ 与 $0.75$）给出下轮更新决策。',
              linkedLesson: 1,
              point: 'tr',
              answer: '$r_k\\approx 1.867>0.75$ 且在边界，接受新点并扩大信赖域半径至 $\\Delta_{k+1}=2$。',
              steps: [
                '计算实际下降 $\\Delta f_k = 10 - 7.2 = 2.8$。',
                '下降比值 $r_k = \\frac{\\Delta f_k}{\\Delta q_k} = \\frac{2.8}{1.5} = \\frac{28}{15} \\approx 1.867$。',
                '因 $r_k > 0.75$ 且试探位移长度 $\\|\\mathbf{d}_k^C\\|=1=\\Delta_k$ 恰好达到当前边界，故接受 $\\mathbf{x}_{k+1}=\\mathbf{x}_k+(1,0)^\\top$ 并扩大半径 $\\Delta_{k+1}=2\\Delta_k=2$。'
              ]
            }
          ]
        }
      ]
    },
    107: {
      points: {
        nls: {
          t: '高斯–牛顿与 L-M 方法方程',
          b: '先由残差向量 $F(\\mathbf{x})$ 求雅可比矩阵 $J(\\mathbf{x})$。高斯–牛顿解 $(J^\\top J)\\mathbf{d}=-J^\\top F$；加入阻尼 $\\mu>0$ 后变为 $(J^\\top J+\\mu I)\\mathbf{d}=-J^\\top F$，可确保可逆并限制步长。'
        }
      },
      questions: [
        {
          id: '107.1',
          stars: 2,
          points: ['nls'],
          stem: '考虑非线性最小二乘问题 $\\min f(x_1,x_2)=\\frac{1}{2}(F_1^2+F_2^2)$，其中 $F_1(x_1,x_2)=x_1+x_2-2$，$F_2(x_1,x_2)=x_1^2+x_2-3$，初始点 $\\mathbf{x}_0=(1,1)^\\top$。',
          parts: [
            {
              lab: '(1)',
              ask: '计算当前点的高斯–牛顿位移 $\\mathbf{d}_{GN}$，并检查走完整一步后的目标值是否下降。',
              linkedLesson: 1,
              point: 'nls',
              answer: '$\\mathbf{d}_{GN}=(1,-1)^\\top$，新点 $(2,0)^\\top$ 目标值仍为 $0.5$（未下降）。',
              steps: [
                '在 $(1,1)$ 处，残差 $F(1,1)=(0, -1)^\\top$，起点目标值 $f(1,1)=\\frac{1}{2}(0+1)=0.5$。',
                '雅可比矩阵 $J(x)=\\begin{bmatrix}1 & 1\\\\ 2x_1 & 1\\end{bmatrix}$，代入 $(1,1)$ 得 $J=\\begin{bmatrix}1 & 1\\\\ 2 & 1\\end{bmatrix}$。',
                '算系数阵 $J^\\top J=\\begin{bmatrix}1&2\\\\1&1\\end{bmatrix}\\begin{bmatrix}1&1\\\\2&1\\end{bmatrix}=\\begin{bmatrix}5&3\\\\3&2\\end{bmatrix}$，右端 $-J^\\top F=-\\begin{bmatrix}1&2\\\\1&1\\end{bmatrix}\\begin{bmatrix}0\\\\-1\\end{bmatrix}=\\begin{bmatrix}2\\\\1\\end{bmatrix}$。',
                '解得 $\\mathbf{d}_{GN}=(1,-1)^\\top$，走全步得 $(2,0)^\\top$，代回算 $F(2,0)=(0, 1)^\\top$，目标值仍是 $0.5$，未能下降！'
              ]
            },
            {
              lab: '(2)',
              ask: '改用阻尼参数 $\\mu=2$ 的 L-M 方法计算位移 $\\mathbf{d}_{LM}$ 并核对新目标值。',
              linkedLesson: 2,
              point: 'nls',
              answer: '$\\mathbf{d}_{LM}=(\\frac{5}{19}, \\frac{1}{19})^\\top$，新目标值降为约 $0.112 < 0.5$。',
              steps: [
                '在左侧矩阵对角线加上 $2I$：$J^\\top J+2I=\\begin{bmatrix}7&3\\\\3&4\\end{bmatrix}$（行列式 $28-9=19$）。',
                '解 $\\begin{bmatrix}7&3\\\\3&4\\end{bmatrix}\\mathbf{d}_{LM}=\\begin{bmatrix}2\\\\1\\end{bmatrix}$ 得 $\\mathbf{d}_{LM}=\\frac{1}{19}\\begin{bmatrix}4&-3\\\\-3&7\\end{bmatrix}\\begin{bmatrix}2\\\\1\\end{bmatrix}=(\\frac{5}{19}, \\frac{1}{19})^\\top \\approx (0.263, 0.053)^\\top$。',
                '新点约为 $(1.263, 1.053)^\\top$，残差约为 $(0.316, -0.352)^\\top$，新目标值 $\\approx 0.112$，比 $0.5$ 大幅下降！'
              ]
            }
          ]
        }
      ]
    },
    108: {
      points: {
        kkt: {
          t: 'KKT 四条核对清单与拉格朗日对偶',
          b: '不等式必须统一写成 $g_j(\\mathbf{x})\\ge 0$ 配套 $L=f-\\sum \\lambda_j g_j$ 与 $\\lambda_j\\ge 0$。分类讨论互补松弛 $\\lambda_j g_j=0$ 即可系统求解；对于凸规划，满足 KKT 即全局最优。'
        }
      },
      questions: [
        {
          id: '108.1',
          stars: 3,
          points: ['kkt'],
          stem: '（期末必考母题）求解带不等式约束的二次规划问题：$\\min f(x_1, x_2) = (x_1 - 3)^2 + (x_2 - 2)^2$，满足 $x_1 + x_2 \\le 3$，$x_1 \\ge 0$，$x_2 \\ge 0$。',
          parts: [
            {
              lab: '求解',
              ask: '严格写出标准型拉格朗日函数及 KKT 条件，分情况求解并说明全局最优性。',
              linkedLesson: 1,
              point: 'kkt',
              answer: '全局最优解为 $\\mathbf{x}^*=(2,1)^\\top$，最优乘子 $\\lambda_1=2, \\lambda_2=\\lambda_3=0$，最优值 $2$。',
              steps: [
                '把所有不等式改写成 $\\ge 0$ 形式：$g_1=3-x_1-x_2\\ge 0$，$g_2=x_1\\ge 0$，$g_3=x_2\\ge 0$。',
                '写拉格朗日函数：$L=(x_1-3)^2+(x_2-2)^2 - \\lambda_1(3-x_1-x_2) - \\lambda_2 x_1 - \\lambda_3 x_2$。',
                '列出 KKT 条件：$\\begin{cases}2(x_1-3)+\\lambda_1-\\lambda_2=0 \\\\ 2(x_2-2)+\\lambda_1-\\lambda_3=0 \\\\ g_1,g_2,g_3\\ge 0,\\; \\lambda_1,\\lambda_2,\\lambda_3\\ge 0,\\; \\lambda_j g_j=0\\end{cases}$。',
                '先试假设 $x_1>0, x_2>0$（则互补松弛给出 $\\lambda_2=\\lambda_3=0$）：① 若 $\\lambda_1=0$，得 $(3,2)$ 违反 $g_1\\ge 0$，舍去；② 若 $g_1=0$，则由 $2(x_1-3)+\\lambda_1=0$ 与 $2(x_2-2)+\\lambda_1=0$ 相减得 $x_1-x_2=1$，联立 $x_1+x_2=3$ 解得 $x_1=2>0, x_2=1>0$，且 $\\lambda_1=2(3-2)=2\\ge 0$！',
                '全部 KKT 条件满足！又因目标 $f$ 严格凸且全部约束为线性函数（凸规划），故 $\\mathbf{x}^*=(2,1)^\\top$ 是唯一全局最优解，最优值 $f(2,1)=1+1=2$。'
              ]
            }
          ]
        },
        {
          id: '108.2',
          stars: 2,
          points: ['kkt'],
          stem: '设原问题为 $\\min f(x_1,x_2)=x_1^2+2x_2^2$，满足 $x_1+x_2\\ge 3$。求其拉格朗日对偶函数 $q(\\lambda)$ 与对偶最优值 $d^*$，并验证强对偶成立。',
          parts: [
            {
              lab: '求解',
              ask: '写出 $q(\\lambda)$、最大化对偶问题并比较原问题最优值。',
              linkedLesson: 2,
              point: 'kkt',
              answer: '$q(\\lambda)=3\\lambda-\\frac{3}{8}\\lambda^2$（$\\lambda\\ge 0$），在 $\\lambda^*=4$ 取最大对偶值 $d^*=6=p^*$。',
              steps: [
                '记约束 $g(x)=x_1+x_2-3\\ge 0$，构造 $L(x,\\lambda)=x_1^2+2x_2^2-\\lambda(x_1+x_2-3)$（$\\lambda\\ge 0$）。',
                '固定 $\\lambda$，求无约束极小值 $\\inf_x L$：令 $\\frac{\\partial L}{\\partial x_1}=2x_1-\\lambda=0 \\implies x_1=\\frac{\\lambda}{2}$；$\\frac{\\partial L}{\\partial x_2}=4x_2-\\lambda=0 \\implies x_2=\\frac{\\lambda}{4}$。',
                '代回 $L$ 得对偶函数：$q(\\lambda)=\\frac{\\lambda^2}{4}+\\frac{2\\lambda^2}{16}-\\lambda(\\frac{3\\lambda}{4}-3)=3\\lambda-\\frac{3}{8}\\lambda^2$。',
                '求对偶问题 $\\max_{\\lambda\\ge 0} q(\\lambda)$：导数 $3-\\frac{3}{4}\\lambda=0 \\implies \\lambda^*=4$，得 $d^*=q(4)=12-6=6$。',
                '对应的原变量点 $(x_1,x_2)=(2,1)^\\top$ 满足原约束 $2+1=3\\ge 3$ 且 $f(2,1)=4+2=6=d^*$，故强对偶成立，原最优值 $p^*=6$。'
              ]
            }
          ]
        }
      ]
    },
    109: {
      points: {
        penalty: {
          t: '外罚函数、内点障碍与乘子法区别',
          b: '外罚函数允许不可行，$r\\to\\infty$ 从外逼近；内点障碍严格留在 $g>0$ 内部，$\\mu\\to 0^+$ 从内逼近；增广乘子法用有限 $\\sigma$ 配合更新 $\\lambda^+=\\lambda-\\sigma h$ 实现精确收敛。'
        }
      },
      questions: [
        {
          id: '109.1',
          stars: 2,
          points: ['penalty'],
          stem: '用外罚函数法与乘子法求解等式约束问题 $\\min x^2+y^2$，满足 $x+y-2=0$。',
          parts: [
            {
              lab: '(1)',
              ask: '写出外罚函数 $P_r(x,y)$，求出极小点 $(x(r),y(r))$ 并求 $r\\to\\infty$ 的极限。',
              linkedLesson: 0,
              point: 'penalty',
              answer: '$x(r)=y(r)=\\frac{2r}{1+2r}$，当 $r\\to\\infty$ 时趋于 $(1,1)$。',
              steps: [
                '构造外罚函数 $P_r(x,y)=x^2+y^2+r(x+y-2)^2$。',
                '令偏导为零：$2x+2r(x+y-2)=0$ 且 $2y+2r(x+y-2)=0$，立刻得 $x=y$。',
                '代回化简得 $(1+2r)x=2r \\implies x(r)=y(r)=\\frac{2r}{1+2r}$。当 $r\\to\\infty$ 时极限为 $(1,1)^\\top$。'
              ]
            },
            {
              lab: '(2)',
              ask: '改用增广拉格朗日乘子法（取 $\\sigma=2$，初值 $\\lambda_0=0$）计算前两轮的迭代点与乘子更新。',
              linkedLesson: 2,
              point: 'penalty',
              answer: '第 1 轮 $x_1=y_1=\\frac{2}{3}, \\lambda_1=\\frac{4}{3}$；第 2 轮 $x_2=y_2=\\frac{8}{9}, \\lambda_2=\\frac{16}{9}$。',
              steps: [
                '增广函数 $\\Psi(x,y,\\lambda)=x^2+y^2-\\lambda(x+y-2)+\\frac{\\sigma}{2}(x+y-2)^2$。',
                '第 1 轮（$\\lambda_0=0, \\sigma=2$）：最小化 $x^2+y^2+(x+y-2)^2$（即 $r=1$ 情形）得 $x_1=y_1=\\frac{2}{3}$，偏差 $h_1=\\frac{4}{3}-2=-\\frac{2}{3}$。',
                '更新乘子：$\\lambda_1=\\lambda_0-\\sigma h_1=0-2(-\\frac{2}{3})=\\frac{4}{3}$。',
                '第 2 轮：偏导方程 $2x-\\frac{4}{3}+2(2x-2)=0 \\implies 6x=\\frac{16}{3} \\implies x_2=y_2=\\frac{8}{9}$（可见即使 $\\sigma$ 不变大也快速趋向 $1$！）。'
              ]
            }
          ]
        },
        {
          id: '109.2',
          stars: 2,
          points: ['penalty'],
          stem: '用对数障碍内点法求解 $\\min \\frac{1}{2}x^2$，满足 $x\\ge 1$，写出障碍子问题极小点 $x(\\mu)$ 并检验 $\\mu\\to 0^+$ 的极限。',
          parts: [
            {
              lab: '求解',
              ask: '求解 $B_\\mu(x)$ 的严格可行极小点。',
              linkedLesson: 1,
              point: 'penalty',
              answer: '$x(\\mu)=\\frac{1+\\sqrt{1+4\\mu}}{2} > 1$，当 $\\mu\\to 0^+$ 时趋于 $1$。',
              steps: [
                '约束写成 $g(x)=x-1\\ge 0$，在严格内部 $x>1$ 上构造对数障碍 $B_\\mu(x)=\\frac{1}{2}x^2-\\mu\\ln(x-1)$（$\\mu>0$）。',
                '求导令零：$B\'_\\mu(x)=x-\\frac{\\mu}{x-1}=0 \\implies x^2-x-\\mu=0$。',
                '解二次方程取大于 $1$ 的可行根：$x(\\mu)=\\frac{1+\\sqrt{1+4\\mu}}{2} > 1$（另一负根落在可行域外舍去）。',
                '令 $\\mu\\to 0^+$ 得 $\\lim x(\\mu)=\\frac{1+1}{2}=1$，从可行域右侧平滑逼近边界最优点。'
              ]
            }
          ]
        }
      ]
    },
    110: {
      points: {
        feasible: {
          t: '梯度投影与可行方向',
          b: '在约束流形上移动，核心做法是先算出无约束负梯度 $-\\nabla f$，再投影到允许保持约束成立的零空间/切空间方向上，结合可行区间求步长。'
        }
      },
      questions: [
        {
          id: '110.1',
          stars: 2,
          points: ['feasible'],
          stem: '用梯度投影法求解问题 $\\min f(x_1,x_2)=x_1^2+2x_2^2$，满足 $x_1+x_2=3,\\; x_1,x_2\\ge 0$，从起点 $\\mathbf{x}_0=(3,0)^\\top$ 出发。',
          parts: [
            {
              lab: '求解',
              ask: '求投影搜索方向 $\\mathbf{d}_0$ 与沿该方向的精确步长，完成一次更新。',
              linkedLesson: 1,
              point: 'feasible',
              answer: '$\\mathbf{d}_0=(-3,3)^\\top$，步长 $\\alpha_0=\\frac{1}{3}$，一步到达 $(2,1)^\\top$。',
              steps: [
                '在 $(3,0)^\\top$ 计算负梯度：$\\mathbf{v}=-\\nabla f(3,0)=(-6,0)^\\top$。',
                '沿约束直线 $x_1+x_2=3$ 的方向向量可取 $\\mathbf{u}=(-1,1)^\\top$（满足 $d_1+d_2=0$）。',
                '计算投影方向 $\\mathbf{d}_0=\\frac{\\mathbf{v}^\\top\\mathbf{u}}{\\mathbf{u}^\\top\\mathbf{u}}\\mathbf{u}=\\frac{(-6)(-1)+0}{2}(-1,1)^\\top=(-3,3)^\\top$（且当 $\\alpha>0$ 时保持非负可行）。',
                '沿线点 $(3-3\\alpha,\\; 3\\alpha)$ 要求非负得 $0\\le\\alpha\\le 1$；代入 $f(\\alpha)=(3-3\\alpha)^2+2(3\\alpha)^2=27\\alpha^2-18\\alpha+9$，求导得 $\\alpha_0=\\frac{1}{3}$，到达 $(2,1)^\\top$（已最优）。'
              ]
            }
          ]
        }
      ]
    },
    111: {
      points: {
        qp: {
          t: '等式 QP KKT 系统与不等式有效集法',
          b: '解等式 QP 时注意 $\\frac{1}{2}\\mathbf{x}^\\top H\\mathbf{x}$ 的海森矩阵元素是普通多项式系数的 2 倍关系！有效集法则在“固定工作集求位移 $\\mathbf{d}$”与“$\\mathbf{d}=0$ 时看乘子符号踢出多余边”之间循环。'
        }
      },
      questions: [
        {
          id: '111.1',
          stars: 3,
          points: ['qp'],
          stem: '求解等式约束二次规划：$\\min f(x_1,x_2)=x_1^2+2x_2^2-2x_1-4x_2$，满足 $x_1+x_2=3$。',
          parts: [
            {
              lab: '求解',
              ask: '分别用 KKT 联立线性方程法与零空间法求出最优解。',
              linkedLesson: 1,
              point: 'qp',
              answer: '最优解 $\\mathbf{x}^*=(\\frac{5}{3}, \\frac{4}{3})^\\top$，乘子 $\\lambda^*=\\frac{4}{3}$。',
              steps: [
                '【方法一：KKT 线性系统】写成标准型 $\\frac{1}{2}\\mathbf{x}^\\top H\\mathbf{x}+\\mathbf{c}^\\top\\mathbf{x}$，读出 $H=\\begin{bmatrix}2&0\\\\0&4\\end{bmatrix}$，$\\mathbf{c}=(-2,-4)^\\top$，$A=[1,1]$，$b=3$。',
                '写方程 $H\\mathbf{x}-A^\\top\\lambda=-\\mathbf{c}$ 与 $A\\mathbf{x}=b$，即 $2x_1-\\lambda=2$，$4x_2-\\lambda=4$，$x_1+x_2=3$。',
                '前两式相减消去 $\\lambda$ 得 $2x_1-4x_2=-2 \\implies x_1=2x_2-1$；代入 $x_1+x_2=3$ 得 $x_2=\\frac{4}{3},\\; x_1=\\frac{5}{3},\\; \\lambda=\\frac{4}{3}$。',
                '【方法二：零空间法验证】取特解 $(3,0)^\\top$ 与零空间方向 $(1,-1)^\\top$，令 $\\mathbf{x}=(3+z,-z)^\\top$ 代入得 $3z^2+8z+3$，导数 $6z+8=0 \\implies z=-\\frac{4}{3}$，得同一解 $(\\frac{5}{3},\\frac{4}{3})^\\top$。'
              ]
            }
          ]
        },
        {
          id: '111.2',
          stars: 3,
          points: ['qp'],
          stem: '用有效集法求解不等式约束二次规划：$\\min f(x_1,x_2)=(x_1-2)^2+(x_2-2)^2$，满足 $g_1=2-x_1-x_2\\ge 0,\\; g_2=x_1\\ge 0,\\; g_3=x_2\\ge 0$。从初始点 $\\mathbf{x}_0=(0,0)^\\top$ 出发（初始工作集 $\\mathcal{W}_0=\\{2,3\\}$）。',
          parts: [
            {
              lab: '求解',
              ask: '演示每轮工作集调整、步长截断与最终乘子检验过程。',
              linkedLesson: 2,
              point: 'qp',
              answer: '经由 $(0,0)\\to(2,0)\\to(1,1)$ 收敛，全局最优解 $(1,1)^\\top$。',
              steps: [
                '第 1 轮：在 $(0,0)$，工作集 $\\mathcal{W}_0=\\{2,3\\}$ 锁死两坐标轴，解等式子问题得 $\\mathbf{d}=(0,0)^\\top$。算乘子：$\\nabla f(0,0)=(-4,-4)^\\top=\\lambda_2(1,0)^\\top+\\lambda_3(0,1)^\\top$ 得 $\\lambda_2=-4<0, \\lambda_3=-4<0$。踢出 $g_2$ 得 $\\mathcal{W}_1=\\{3\\}$。',
                '第 2 轮：保持 $d_2=0$ 解 $\\min (d_1-2)^2$ 得 $\\mathbf{d}=(2,0)^\\top$。检查非工作集边界 $g_1$：$2-(0+2\\alpha)-0\\ge 0 \\implies \\alpha\\le 1$，取 $\\alpha=1$ 走到 $(2,0)^\\top$，撞上边界 $g_1$，新工作集 $\\mathcal{W}_2=\\{1,3\\}$。',
                '第 3 轮：在 $(2,0)$ 两约束锁死得 $\\mathbf{d}=(0,0)^\\top$。算乘子：$(0,-4)^\\top=\\lambda_1(-1,-1)^\\top+\\lambda_3(0,1)^\\top$ 得 $\\lambda_1=0,\\; \\lambda_3=-4<0$。踢出负乘子 $g_3$，工作集变为 $\\mathcal{W}_3=\\{1\\}$。',
                '第 4 轮：沿斜边 $d_1+d_2=0$ 解 $\\min d_1^2+(d_2-2)^2$ 得 $\\mathbf{d}=(-1,1)^\\top$，最大步长 $\\alpha=1$ 可达 $(1,1)^\\top$。在 $(1,1)$ 处 $\\nabla f=(-2,-2)^\\top=\\lambda_1(-1,-1)^\\top$ 解得 $\\lambda_1=2\\ge 0$，满足 KKT 收工！'
              ]
            }
          ]
        }
      ]
    },
    112: {
      points: {
        sqp: {
          t: 'SQP 一轮子问题与 L₁ 价值函数检验',
          b: 'SQP 每步在当前点构造“二次目标 + 线性化约束”子问题解出位移 $\\mathbf{d}$（注意线性化约束必须包含当前偏差值 $h(\\mathbf{x}_k)$！），再用 $\\phi_1(\\mathbf{x})=f(\\mathbf{x})+w|h(\\mathbf{x})|$ 决定步长是否被接受。'
        }
      },
      questions: [
        {
          id: '112.1',
          stars: 3,
          points: ['sqp'],
          stem: '考虑非线性等式约束优化问题 $\\min f(x_1,x_2)=x_1^2+x_2^2$，满足 $h(x_1,x_2)=x_1^2+x_2-2=0$。在当前点 $\\mathbf{x}_0=(2,0)^\\top$ 取近似海森矩阵 $B_0=I$。',
          parts: [
            {
              lab: '(1)',
              ask: '建立当前点处的 SQP 二次规划子问题并求出搜索步 $\\mathbf{d}_0$。',
              linkedLesson: 1,
              point: 'sqp',
              answer: '子问题为 $\\min 4d_1+\\frac{1}{2}(d_1^2+d_2^2)\\;\\text{s.t.}\\;2+4d_1+d_2=0$，解得 $\\mathbf{d}_0=(-\\frac{12}{17}, \\frac{14}{17})^\\top$。',
              steps: [
                '在 $\\mathbf{x}_0=(2,0)^\\top$ 算当前值与梯度：$\\nabla f(2,0)=(4,0)^\\top$，$h(2,0)=4+0-2=2$，$\\nabla h(2,0)=(2x_1,1)^\\top=(4,1)^\\top$。',
                '写出 SQP 子问题：$\\min \\nabla f^\\top\\mathbf{d}+\\frac{1}{2}\\mathbf{d}^\\top B_0\\mathbf{d}=4d_1+\\frac{1}{2}(d_1^2+d_2^2)$，满足线性化等式 $2+4d_1+d_2=0$。',
                '写等式 QP 驻点方程：$4+d_1-4\\lambda=0$，$d_2-\\lambda=0$，即 $d_1=4\\lambda-4, d_2=\\lambda$。',
                '代入约束 $2+4(4\\lambda-4)+\\lambda=0 \\implies 17\\lambda=14 \\implies \\lambda=\\frac{14}{17}$，得 $\\mathbf{d}_0=(-\\frac{12}{17}, \\frac{14}{17})^\\top$。'
              ]
            },
            {
              lab: '(2)',
              ask: '取价值函数 $\\phi_1(\\mathbf{x})=f(\\mathbf{x})+2|h(\\mathbf{x})|$，检验全步 $\\alpha=1$ 的试探点是否改善综合价值？',
              linkedLesson: 2,
              point: 'sqp',
              answer: '$\\phi_1(\\mathbf{x}_0)=8$，新点 $\\phi_1(\\mathbf{x}_1)=\\frac{968}{289}\\approx 3.35 < 8$，综合分数显著下降，接受全步！',
              steps: [
                '算起点价值函数：$\\phi_1(2,0)=4+2|2|=8$。',
                '算全步新点 $\\mathbf{x}_1=(2-\\frac{12}{17},\\; \\frac{14}{17})^\\top=(\\frac{22}{17},\\; \\frac{14}{17})^\\top$。',
                '算新点目标与偏差：$f(\\mathbf{x}_1)=\\frac{484+196}{289}=\\frac{680}{289}\\approx 2.35$，$h(\\mathbf{x}_1)=\\frac{484}{289}+\\frac{14}{17}-2=\\frac{144}{289}\\approx 0.50$。',
                '算新价值函数：$\\phi_1(\\mathbf{x}_1)=\\frac{680}{289}+2\\times\\frac{144}{289}=\\frac{968}{289}\\approx 3.35 < 8$，综合代价大幅降低，可以接受全步！'
              ]
            }
          ]
        }
      ]
    }
  };
})(window);
