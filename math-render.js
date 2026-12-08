/* 零依赖离线数学公式排版引擎 */
(function (global) {
  'use strict';

  function escapeHtml(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  const TEX_SYMBOLS = {
    lambda: 'λ', Lambda: 'Λ', mu: 'μ', nu: 'ν', xi: 'ξ', Xi: 'Ξ',
    pi: 'π', Pi: 'Π', rho: 'ρ', sigma: 'σ', Sigma: 'Σ', tau: 'τ',
    theta: 'θ', Theta: 'Θ', omega: 'ω', Omega: 'Ω', alpha: 'α', beta: 'β',
    gamma: 'γ', Gamma: 'Γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', varepsilon: 'ε',
    phi: 'φ', varphi: 'φ', Phi: 'Φ', psi: 'ψ', Psi: 'Ψ', eta: 'η', zeta: 'ζ', kappa: 'κ',
    nabla: '∇', partial: '∂', infty: '∞', ell: 'ℓ',
    le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠',
    succ: '≻', succeq: '≽', prec: '≺', preceq: '≼',
    approx: '≈', equiv: '≡', sim: '~', propto: '∝',
    in: '∈', notin: '∉', subset: '⊂', subseteq: '⊆', supset: '⊃',
    cap: '∩', cup: '∪', emptyset: '∅', forall: '∀', exists: '∃',
    cdot: '·', cdots: '⋯', ldots: '…', dots: '…', vdots: '⋮', ddots: '⋱', times: '×', div: '÷',
    pm: '±', mp: '∓', circ: '∘', oplus: '⊕', otimes: '⊗',
    to: '→', rightarrow: '→', leftarrow: '←', mapsto: '↦',
    Rightarrow: '⇒', implies: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔', iff: '⇔',
    top: 'T', bot: '⊥', perp: '⊥', angle: '∠', prime: '′', d: 'd',
    langle: '⟨', rangle: '⟩', mid: '∣', parallel: '∥',
    quad: '\u2003', qquad: '\u2003\u2003'
  };

  const BIG_OPS = {
    sum: { sym: '∑', cls: 'op-sum' },
    prod: { sym: '∏', cls: 'op-prod' },
    int: { sym: '∫', cls: 'op-int' },
    inf: { sym: 'inf', cls: 'op-word' },
    sup: { sym: 'sup', cls: 'op-word' },
    min: { sym: 'min', cls: 'op-word' },
    max: { sym: 'max', cls: 'op-word' },
    lim: { sym: 'lim', cls: 'op-word' },
    argmin: { sym: 'arg min', cls: 'op-word' }
  };

  const FN_NAMES = new Set([
    'sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'arcsin', 'arccos', 'arctan',
    'sinh', 'cosh', 'tanh', 'ln', 'log', 'exp', 'det', 'diag', 'rank', 'tr',
    'Var', 'Cov', 'Corr', 'Pr', 'Poisson', 'Exp', 'Binomial', 'diag'
  ]);

  function skipSpaces(str, pos) {
    while (pos < str.length && /\s/.test(str[pos])) pos++;
    return pos;
  }

  // 括号平衡读取器：读取 {...} 内的内容及结束位置
  function readBalancedGroup(str, pos) {
    pos = skipSpaces(str, pos);
    if (pos >= str.length || str[pos] !== '{') {
      return { content: '', next: pos, ok: false };
    }
    let depth = 0;
    let i = pos;
    while (i < str.length) {
      const ch = str[i];
      if (ch === '\\' && i + 1 < str.length) {
        i += 2;
        continue;
      }
      if (ch === '{') {
        depth++;
      } else if (ch === '}') {
        depth--;
        if (depth === 0) {
          return { content: str.slice(pos + 1, i), next: i + 1, ok: true };
        }
      }
      i++;
    }
    return { content: str.slice(pos + 1), next: str.length, ok: false };
  }

  // 读取单个原子（用于上下标或单参数）
  function readAtom(str, pos) {
    pos = skipSpaces(str, pos);
    if (pos >= str.length) return { raw: '', next: pos };
    if (str[pos] === '{') {
      const grp = readBalancedGroup(str, pos);
      return { raw: grp.content, next: grp.next };
    }
    if (str[pos] === '\\') {
      let end = pos + 1;
      if (end < str.length && /[a-zA-Z]/.test(str[end])) {
        while (end < str.length && /[a-zA-Z]/.test(str[end])) end++;
      } else if (end < str.length) {
        end++;
      }
      const cmd = str.slice(pos + 1, end);
      if (cmd === 'frac' || cmd === 'sqrt' || cmd === 'mathbf' || cmd === 'vec' || cmd === 'text') {
        const g1 = readBalancedGroup(str, end);
        if (cmd === 'frac') {
          const g2 = readBalancedGroup(str, g1.next);
          return { raw: str.slice(pos, g2.next), next: g2.next };
        }
        return { raw: str.slice(pos, g1.next), next: g1.next };
      }
      return { raw: str.slice(pos, end), next: end };
    }
    return { raw: str[pos], next: pos + 1 };
  }

  function renderMatrix(body, cls) {
    const rows = body.trim().split(/\\\\/);
    const trs = rows
      .filter(r => r.trim() !== '')
      .map(row => {
        const cells = row.split('&').map(cell => '<td>' + parseFragment(cell.trim()) + '</td>').join('');
        return '<tr>' + cells + '</tr>';
      })
      .join('');
    return '<table class="' + (cls || 'mtx') + '"><tbody>' + trs + '</tbody></table>';
  }

  function parseScripts(str, pos) {
    let sub = null;
    let sup = null;
    let cur = pos;
    for (let round = 0; round < 2; round++) {
      const p = skipSpaces(str, cur);
      if (p < str.length && (str[p] === '_' || str[p] === '^')) {
        const kind = str[p];
        const atom = readAtom(str, p + 1);
        if (kind === '_' && sub === null) sub = atom.raw;
        else if (kind === '^' && sup === null) sup = atom.raw;
        cur = atom.next;
      } else {
        break;
      }
    }
    return { sub, sup, next: cur };
  }

  function attachScripts(baseHtml, subRaw, supRaw) {
    if (subRaw === null && supRaw === null) return baseHtml;
    const subHtml = subRaw !== null ? parseFragment(subRaw) : null;
    const supHtml = supRaw !== null ? parseFragment(supRaw) : null;
    if (subHtml !== null && supHtml !== null) {
      return baseHtml + '<span class="subsup"><sup>' + supHtml + '</sup><sub>' + subHtml + '</sub></span>';
    }
    if (supHtml !== null) return baseHtml + '<sup>' + supHtml + '</sup>';
    return baseHtml + '<sub>' + subHtml + '</sub>';
  }

  function parseFragment(tex) {
    const str = String(tex ?? '');
    let out = '';
    let i = 0;

    while (i < str.length) {
      const ch = str[i];

      // 处理空格
      if (/\s/.test(ch)) {
        if (out && !out.endsWith(' ')) out += ' ';
        i++;
        continue;
      }

      // 处理反斜杠命令
      if (ch === '\\') {
        if (i + 1 >= str.length) {
          i++;
          continue;
        }
        const nextCh = str[i + 1];
        if (nextCh === '{' || nextCh === '}' || nextCh === '%' || nextCh === '$') {
          const tok = escapeHtml(nextCh);
          const sc = parseScripts(str, i + 2);
          out += attachScripts(tok, sc.sub, sc.sup);
          i = sc.next;
          continue;
        }
        if (nextCh === '|') {
          const sc = parseScripts(str, i + 2);
          out += attachScripts('‖', sc.sub, sc.sup);
          i = sc.next;
          continue;
        }
        if (nextCh === ',' || nextCh === ';') {
          out += '<span class="m-sp"></span>';
          i += 2;
          continue;
        }
        if (nextCh === '\\') {
          out += '<br>';
          i += 2;
          continue;
        }

        let end = i + 1;
        while (end < str.length && /[a-zA-Z]/.test(str[end])) end++;
        const cmd = str.slice(i + 1, end);

        if (cmd === 'left' || cmd === 'right') {
          i = end;
          continue;
        }

        if (cmd === 'begin') {
          const env = readBalancedGroup(str, end);
          const endTag = '\\end{' + env.content.trim() + '}';
          const closeIdx = str.indexOf(endTag, env.next);
          if (closeIdx !== -1) {
            const inner = str.slice(env.next, closeIdx);
            const envName = env.content.trim();
            const cls = envName === 'pmatrix' ? 'mtx mtx-round' : (envName === 'cases' ? 'mtx mtx-cases' : 'mtx');
            const tbl = renderMatrix(inner, cls);
            const sc = parseScripts(str, closeIdx + endTag.length);
            out += attachScripts(tbl, sc.sub, sc.sup);
            i = sc.next;
            continue;
          }
        }

        if (cmd === 'frac') {
          const num = readBalancedGroup(str, end);
          const den = readBalancedGroup(str, num.next);
          const html = '<span class="frac"><span>' + parseFragment(num.content) + '</span><span>' + parseFragment(den.content) + '</span></span>';
          const sc = parseScripts(str, den.next);
          out += attachScripts(html, sc.sub, sc.sup);
          i = sc.next;
          continue;
        }

        if (cmd === 'sqrt') {
          const inner = readBalancedGroup(str, end);
          const html = '<span class="sqrt"><span class="sqrt-rad">√</span><span class="sqrt-body">' + parseFragment(inner.content) + '</span></span>';
          const sc = parseScripts(str, inner.next);
          out += attachScripts(html, sc.sub, sc.sup);
          i = sc.next;
          continue;
        }

        if (cmd === 'mathbf' || cmd === 'vec' || cmd === 'boldsymbol') {
          const inner = readBalancedGroup(str, end);
          const html = '<strong class="vec">' + parseFragment(inner.content) + '</strong>';
          const sc = parseScripts(str, inner.next);
          out += attachScripts(html, sc.sub, sc.sup);
          i = sc.next;
          continue;
        }

        if (cmd === 'text' || cmd === 'mathrm') {
          const inner = readBalancedGroup(str, end);
          const html = '<span class="m-text">' + escapeHtml(inner.content) + '</span>';
          const sc = parseScripts(str, inner.next);
          out += attachScripts(html, sc.sub, sc.sup);
          i = sc.next;
          continue;
        }

        if (cmd === 'mathbb' || cmd === 'mathcal') {
          const inner = readBalancedGroup(str, end);
          const cls = cmd === 'mathbb' ? 'm-bb' : 'm-cal';
          const tag = cmd === 'mathbb' ? 'strong' : 'span';
          const html = '<' + tag + ' class="' + cls + '">' + parseFragment(inner.content) + '</' + tag + '>';
          const sc = parseScripts(str, inner.next);
          out += attachScripts(html, sc.sub, sc.sup);
          i = sc.next;
          continue;
        }

        if (cmd === 'stackrel') {
          const topG = readBalancedGroup(str, end);
          const botG = readBalancedGroup(str, topG.next);
          const html = '<span class="op-lim op-stack"><span class="op-sup">' + parseFragment(topG.content) + '</span><span>' + parseFragment(botG.content) + '</span></span>';
          const sc = parseScripts(str, botG.next);
          out += attachScripts(html, sc.sub, sc.sup);
          i = sc.next;
          continue;
        }

        if (cmd === 'overline' || cmd === 'bar' || cmd === 'hat' || cmd === 'tilde') {
          const inner = readBalancedGroup(str, end);
          const html = '<span class="m-accent-' + cmd + '">' + parseFragment(inner.content) + '</span>';
          const sc = parseScripts(str, inner.next);
          out += attachScripts(html, sc.sub, sc.sup);
          i = sc.next;
          continue;
        }

        if (BIG_OPS[cmd]) {
          const info = BIG_OPS[cmd];
          const sc = parseScripts(str, end);
          if (sc.sub !== null || sc.sup !== null) {
            const supPart = sc.sup !== null ? '<span class="op-sup">' + parseFragment(sc.sup) + '</span>' : '';
            const subPart = sc.sub !== null ? '<span class="op-sub">' + parseFragment(sc.sub) + '</span>' : '';
            out += '<span class="op-lim ' + info.cls + '">' + supPart + '<span class="op-sym">' + info.sym + '</span>' + subPart + '</span>';
            i = sc.next;
          } else {
            out += '<span class="op-sym ' + info.cls + '">' + info.sym + '</span>';
            i = end;
          }
          continue;
        }

        if (FN_NAMES.has(cmd)) {
          const sc = parseScripts(str, end);
          out += attachScripts('<span class="m-fn">' + cmd + '</span>', sc.sub, sc.sup);
          i = sc.next;
          continue;
        }

        if (Object.prototype.hasOwnProperty.call(TEX_SYMBOLS, cmd)) {
          const sym = TEX_SYMBOLS[cmd];
          const sc = parseScripts(str, end);
          out += attachScripts(sym, sc.sub, sc.sup);
          i = sc.next;
          continue;
        }

        // 未命中已知命令时按原文本输出，避免吞字
        const sc = parseScripts(str, end);
        out += attachScripts(escapeHtml(cmd), sc.sub, sc.sup);
        i = sc.next;
        continue;
      }

      // 处理裸露分组 {...}
      if (ch === '{') {
        const grp = readBalancedGroup(str, i);
        const innerHtml = parseFragment(grp.content);
        const sc = parseScripts(str, grp.next);
        out += attachScripts(innerHtml, sc.sub, sc.sup);
        i = sc.next;
        continue;
      }

      // 处理孤立上下标（容错）
      if (ch === '_' || ch === '^') {
        const sc = parseScripts(str, i);
        out += attachScripts('', sc.sub, sc.sup);
        i = sc.next;
        continue;
      }

      // 处理普通字符及后面的上下标
      let base = ch === '-' ? '−' : escapeHtml(ch);
      if (ch === '<' || ch === '>' || ch === '=') {
        base = '<span class="m-rel">' + escapeHtml(ch) + '</span>';
      } else if (ch === '+') {
        base = '<span class="m-op">+</span>';
      } else if (ch === '−' || ch === '-') {
        base = '<span class="m-op">−</span>';
      }
      const sc = parseScripts(str, i + 1);
      out += attachScripts(base, sc.sub, sc.sup);
      i = sc.next;
    }

    return out;
  }

  function renderTex(tex) {
    return '<span class="m-tex">' + parseFragment(tex) + '</span>';
  }

  // 把纯文本中的 Unicode 极小上下标规范化为 HTML sub/sup
  const SUB_MAP = {
    '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
    'ᵢ': 'i', 'ⱼ': 'j', 'ₖ': 'k', 'ₙ': 'n', 'ₘ': 'm', 'ₓ': 'x', 'ᵧ': 'y', 'ₜ': 't', 'ₛ': 's',
    '₌': '=', '₊': '+', '₋': '−', '₍': '(', '₎': ')'
  };
  const SUP_MAP = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
    'ⁿ': 'n', 'ᵀ': 'T', 'ᴺ': 'N', 'ᶜ': 'C', '⁻': '−', '⁺': '+', '⁽': '(', '⁾': ')', 'ᵃ': 'a', 'ᵗ': 't', 'ᵐ': 'm', 'ʲ': 'j', 'ᵏ': 'k'
  };
  const SUB_RE = new RegExp('[' + Object.keys(SUB_MAP).join('') + ']+', 'g');
  const SUP_RE = new RegExp('[' + Object.keys(SUP_MAP).join('') + ']+', 'g');

  function convertUnicodeScripts(text) {
    return text
      .replace(SUB_RE, seq => '<sub>' + Array.from(seq).map(c => SUB_MAP[c] || c).join('') + '</sub>')
      .replace(SUP_RE, seq => '<sup>' + Array.from(seq).map(c => SUP_MAP[c] || c).join('') + '</sup>');
  }

  function prettifyHtml(html) {
    if (!html) return '';
    const tokens = String(html).split(/(<[^>]+>)/g);
    let supDepth = 0;
    let subDepth = 0;
    return tokens.map(tok => {
      if (!tok) return '';
      if (tok.startsWith('<') && tok.endsWith('>')) {
        const lower = tok.toLowerCase();
        if (/^<sup(\s|>)/.test(lower)) supDepth++;
        else if (/^<\/sup>/.test(lower)) supDepth = Math.max(0, supDepth - 1);
        else if (/^<sub(\s|>)/.test(lower)) subDepth++;
        else if (/^<\/sub>/.test(lower)) subDepth = Math.max(0, subDepth - 1);
        return tok;
      }
      if (supDepth > 0 || subDepth > 0) return tok;
      return convertUnicodeScripts(tok);
    }).join('');
  }

  // 支持在中文句子中内联渲染 $...$ 公式片段
  function renderInlineText(text) {
    const str = String(text ?? '');
    const parts = str.split(/(\$[^$]+\$)/g);
    return parts.map(part => {
      if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
        return renderTex(part.slice(1, -1));
      }
      return prettifyHtml(escapeHtml(part));
    }).join('');
  }

  function renderFormulaBlocks(blocks, fallbackHtml) {
    if (!Array.isArray(blocks) || blocks.length === 0) {
      return '<div class="formula">' + prettifyHtml(fallbackHtml || '') + '</div>';
    }
    const rows = blocks.map(item => {
      const label = item.label ? '<span class="formula-tag">' + escapeHtml(item.label) + '</span>' : '';
      const note = item.note ? '<div class="formula-note">' + renderInlineText(item.note) + '</div>' : '';
      return '<div class="formula-row">' + label + '<div class="formula-main">' + renderTex(item.tex) + note + '</div></div>';
    }).join('');
    return '<div class="formula-stack">' + rows + '</div>';
  }

  global.MathRender = {
    renderTex,
    renderFormulaBlocks,
    prettifyHtml,
    renderInlineText,
    escapeHtml
  };
})(window);
