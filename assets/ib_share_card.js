/*! InvestingBaby Viral Share Card, Presets & Query-Restore Module (V1.29) */
(function () {
  'use strict';

  var FONT_STACK = '"Pretendard", "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", "NanumGothic", sans-serif';
  var WATERMARK = 'investingbaby.com · 무료 투자 계산기';

  function injectStyles() {
    if (document.getElementById('ibsc-style')) return;
    var css = [
      '.ibsc-wrap{margin:16px 0 20px;padding:14px 16px;border-radius:14px;background:rgba(15,23,42,.55);border:1px solid rgba(148,163,184,.22);box-sizing:border-box;max-width:100%}',
      'html.light .ibsc-wrap{background:#f8fafc;border-color:#cbd5e1}',
      '.ibsc-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}',
      '.ibsc-row + .ibsc-row{margin-top:10px;padding-top:10px;border-top:1px dashed rgba(148,163,184,.22)}',
      '.ibsc-lbl{font-size:12px;font-weight:700;color:#94a3b8;margin-right:4px;white-space:nowrap}',
      'html.light .ibsc-lbl{color:#475569}',
      '.ibsc-preset{appearance:none;border:1px solid rgba(56,189,248,.35);background:rgba(56,189,248,.1);color:#e0f2fe;font-size:12.5px;font-weight:600;padding:6px 11px;border-radius:999px;cursor:pointer;transition:all .15s;line-height:1.3;font-family:inherit}',
      'html.light .ibsc-preset{background:#e0f2fe;color:#0369a1;border-color:#7dd3fc}',
      '.ibsc-preset:hover,.ibsc-preset[aria-pressed="true"]{background:#0284c7;color:#fff;border-color:#0284c7}',
      '.ibsc-act{appearance:none;border:1px solid rgba(16,185,129,.45);background:rgba(16,185,129,.14);color:#d1fae5;font-size:12.5px;font-weight:700;padding:8px 13px;border-radius:10px;cursor:pointer;transition:all .15s;display:inline-flex;align-items:center;gap:6px;line-height:1.25;font-family:inherit}',
      'html.light .ibsc-act{background:#ecfdf5;color:#047857;border-color:#6ee7b7}',
      '.ibsc-act:hover{background:#059669;color:#fff;border-color:#059669}',
      '.ibsc-act.is-primary{background:linear-gradient(135deg,#0284c7,#10b981);color:#fff;border-color:transparent}',
      '.ibsc-act.is-primary:hover{filter:brightness(1.07)}',
      '.ibsc-toast{font-size:12px;font-weight:600;color:#34d399;margin-left:4px;min-height:16px}',
      'html.light .ibsc-toast{color:#059669}',
      '@media (max-width:480px){.ibsc-wrap{padding:12px}.ibsc-preset{font-size:12px;padding:6px 9px}.ibsc-act{font-size:12px;padding:7px 10px;flex:1 1 auto;justify-content:center}}'
    ].join('');
    var st = document.createElement('style');
    st.id = 'ibsc-style';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function setInputVal(id, val) {
    var el = document.getElementById(id);
    if (!el) return false;
    el.value = String(val);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }

  function collectInputs(cfg) {
    var out = {};
    (cfg.fields || []).forEach(function (f) {
      var el = document.getElementById(f.id);
      if (el) out[f.param || f.id] = el.value;
    });
    return out;
  }

  function formatInputSummary(cfg) {
    var parts = [];
    (cfg.fields || []).forEach(function (f) {
      var el = document.getElementById(f.id);
      if (!el) return;
      var v = el.value;
      if (el.tagName === 'SELECT' && el.options && el.selectedIndex >= 0) {
        v = el.options[el.selectedIndex].text;
      }
      parts.push(f.label + ' ' + v + (f.unit || ''));
    });
    return parts.join(' · ');
  }

  function extractLiveMetrics(cfg) {
    var items = [];
    if (typeof cfg.getMetrics === 'function') {
      try {
        var custom = cfg.getMetrics();
        if (Array.isArray(custom) && custom.length) return custom.slice(0, 6);
      } catch (e) {}
    }
    var sels = cfg.metricSelectors || [];
    for (var i = 0; i < sels.length; i++) {
      var s = sels[i];
      var el = document.querySelector(s.sel);
      if (el) {
        var t = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
        if (t && t !== '-' && t !== '—') {
          items.push({ label: s.label, value: t.slice(0, 36) });
        }
      }
    }
    if (items.length < 2) {
      var cards = document.querySelectorAll('.kpi, .stat-card, .res-card, .ibsd-kpi, .result-card, table tbody tr');
      for (var j = 0; j < cards.length && items.length < 4; j++) {
        var el = cards[j];
        if (el.tagName === 'TR') {
          var tds = el.querySelectorAll('td');
          if (tds.length >= 3) {
            var c0 = (tds[0].innerText || '').replace(/\s+/g, ' ').trim();
            var c1 = (tds[1].innerText || '').replace(/\s+/g, ' ').trim();
            var c2 = (tds[2].innerText || '').replace(/\s+/g, ' ').trim();
            items.push({ label: c0.slice(0, 22), value: (c2 + ' (' + c1 + ')').slice(0, 28) });
            continue;
          }
        }
        var txt = (el.innerText || '').replace(/\s+/g, ' ').trim();
        if (txt.length >= 4 && txt.length <= 90) {
          var cols = txt.split(/\t|\n/).filter(Boolean);
          if (cols.length >= 2) {
            items.push({ label: cols[0].slice(0, 22), value: cols.slice(1, 3).join(' · ').slice(0, 28) });
          } else {
            items.push({ label: '핵심 결과 ' + (items.length + 1), value: txt.slice(0, 28) });
          }
        }
      }
    }
    if (!items.length) {
      items.push({ label: '시뮬레이션 조건', value: formatInputSummary(cfg).slice(0, 40) || '기본값 적용' });
    }
    return items.slice(0, 4);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function renderCardCanvas(cfg) {
    var W = 1080;
    var metrics = extractLiveMetrics(cfg);
    var H = 640;
    var canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');

    // Background gradient
    var grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#0b1220');
    grad.addColorStop(1, '#132238');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle top accent bar
    var barGrad = ctx.createLinearGradient(0, 0, W, 0);
    barGrad.addColorStop(0, '#0284c7');
    barGrad.addColorStop(1, '#10b981');
    ctx.fillStyle = barGrad;
    ctx.fillRect(0, 0, W, 10);

    // Brand badge & as_of
    ctx.font = '700 22px ' + FONT_STACK;
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('투자데이터허브 · INVESTINGBABY', 56, 68);

    ctx.font = '600 20px ' + FONT_STACK;
    ctx.fillStyle = '#94a3b8';
    var dateStr = '기준일 ' + (cfg.asOf || '2026-12-30');
    ctx.textAlign = 'right';
    ctx.fillText(dateStr, W - 56, 68);
    ctx.textAlign = 'left';

    // Title
    ctx.font = '800 40px ' + FONT_STACK;
    ctx.fillStyle = '#f8fafc';
    ctx.fillText((cfg.title || document.title.split('|')[0].trim()).slice(0, 32), 56, 134);

    // Input condition pill
    var condText = '입력 조건: ' + (formatInputSummary(cfg) || '기본 시나리오');
    roundRect(ctx, 56, 160, W - 112, 54, 12);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.font = '600 22px ' + FONT_STACK;
    ctx.fillStyle = '#bae6fd';
    ctx.fillText(condText.slice(0, 58), 76, 195);

    // Metric grid (2x2)
    var cols = 2;
    var gap = 22;
    var cardW = (W - 112 - gap) / cols;
    var cardH = 140;
    var startY = 244;
    for (var i = 0; i < metrics.length && i < 4; i++) {
      var col = i % cols;
      var row = Math.floor(i / cols);
      var x = 56 + col * (cardW + gap);
      var y = startY + row * (cardH + gap);

      roundRect(ctx, x, y, cardW, cardH, 16);
      ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
      ctx.fill();
      ctx.strokeStyle = i === 0 ? 'rgba(16, 185, 129, 0.55)' : 'rgba(148, 163, 184, 0.24)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.font = '600 21px ' + FONT_STACK;
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(String(metrics[i].label || '').slice(0, 24), x + 26, y + 48, cardW - 52);

      ctx.font = '800 32px ' + FONT_STACK;
      ctx.fillStyle = i === 0 ? '#34d399' : '#f1f5f9';
      ctx.fillText(String(metrics[i].value || '').slice(0, 28), x + 26, y + 104, cardW - 52);
    }

    // Bottom divider & watermark
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(56, H - 72);
    ctx.lineTo(W - 56, H - 72);
    ctx.stroke();

    ctx.font = '500 18px ' + FONT_STACK;
    ctx.fillStyle = '#64748b';
    ctx.fillText('※ 공개 데이터·공식 기반 참고용 계산 결과이며 투자 권유가 아닙니다.', 56, H - 34);

    ctx.font = '700 20px ' + FONT_STACK;
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'right';
    ctx.fillText(WATERMARK, W - 56, H - 34);
    ctx.textAlign = 'left';

    return canvas;
  }

  function buildShareUrl(cfg) {
    var vals = collectInputs(cfg);
    var qs = Object.keys(vals).map(function (k) {
      return encodeURIComponent(k) + '=' + encodeURIComponent(vals[k]);
    }).join('&');
    var base = (location.protocol === 'http:' || location.protocol === 'https:')
      ? (location.origin + location.pathname)
      : ('https://investingbaby.com/' + (cfg.slug || '') + '/');
    return qs ? (base + '?' + qs) : base;
  }

  function buildSummaryText(cfg) {
    var title = cfg.title || document.title.split('|')[0].trim();
    var cond = formatInputSummary(cfg);
    var metrics = extractLiveMetrics(cfg).map(function (m) {
      return '• ' + m.label + ': ' + m.value;
    }).join('\n');
    return [
      '[' + title + ' 계산 결과]',
      cond ? ('조건: ' + cond) : '',
      metrics,
      '직접 계산해보기: ' + buildShareUrl(cfg)
    ].filter(Boolean).join('\n');
  }

  function copyText(str, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(function () {
        if (onDone) onDone(true);
      }, function () {
        fallbackCopy(str, onDone);
      });
    } else {
      fallbackCopy(str, onDone);
    }
  }

  function fallbackCopy(str, onDone) {
    try {
      var ta = document.createElement('textarea');
      ta.value = str;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (onDone) onDone(true);
    } catch (e) {
      if (onDone) onDone(false);
    }
  }

  function restoreFromQuery(cfg) {
    var qs = location.search || '';
    if (!qs || qs.length < 2) return false;
    var sp = new URLSearchParams(qs);
    var applied = false;
    (cfg.fields || []).forEach(function (f) {
      var key = f.param || f.id;
      if (sp.has(key)) {
        if (setInputVal(f.id, sp.get(key))) applied = true;
      } else if (sp.has(f.id)) {
        if (setInputVal(f.id, sp.get(f.id))) applied = true;
      }
    });
    return applied;
  }

  function mount(cfg) {
    if (!cfg) return;
    injectStyles();
    if (document.getElementById('ibscToolbar')) return;

    var anchor = cfg.mountBefore ? document.querySelector(cfg.mountBefore) : null;
    if (!anchor) {
      anchor = document.querySelector('footer') || document.body.lastElementChild;
    }

    var wrap = document.createElement('section');
    wrap.id = 'ibscToolbar';
    wrap.className = 'ibsc-wrap';
    wrap.setAttribute('aria-label', '비교 프리셋 및 결과 공유 도구');

    // Row 1: Presets
    if (Array.isArray(cfg.presets) && cfg.presets.length) {
      var r1 = document.createElement('div');
      r1.className = 'ibsc-row';
      var l1 = document.createElement('span');
      l1.className = 'ibsc-lbl';
      l1.textContent = '⚡ 대표 비교 프리셋';
      r1.appendChild(l1);

      cfg.presets.forEach(function (p, idx) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'ibsc-preset';
        b.setAttribute('data-ibsc-preset', String(idx));
        b.setAttribute('aria-pressed', 'false');
        b.textContent = p.label;
        b.addEventListener('click', function () {
          r1.querySelectorAll('.ibsc-preset').forEach(function (x) {
            x.setAttribute('aria-pressed', 'false');
          });
          b.setAttribute('aria-pressed', 'true');
          Object.keys(p.values || {}).forEach(function (k) {
            setInputVal(k, p.values[k]);
          });
          showToast('프리셋 적용: ' + p.label);
        });
        r1.appendChild(b);
      });
      wrap.appendChild(r1);
    }

    // Row 2: Share Actions
    var r2 = document.createElement('div');
    r2.className = 'ibsc-row';
    var l2 = document.createElement('span');
    l2.className = 'ibsc-lbl';
    l2.textContent = '📤 결과 공유';
    r2.appendChild(l2);

    var btnPng = document.createElement('button');
    btnPng.type = 'button';
    btnPng.id = 'ibscBtnPng';
    btnPng.className = 'ibsc-act is-primary';
    btnPng.textContent = '📸 결과 카드 PNG 저장';
    btnPng.addEventListener('click', function () {
      var c = renderCardCanvas(cfg);
      var url = c.toDataURL('image/png');
      window.IB_SHARE_CARD.lastPngDataUrl = url;
        try { if (window.ibTrackFunnel) window.ibTrackFunnel('result_copy', { tool_slug: cfg.slug || '', method: 'png_download' }); } catch (_e) {}
      var a = document.createElement('a');
      a.href = url;
      a.download = 'investingbaby_' + (cfg.slug || 'result').replace(/[^a-z0-9_-]/gi, '_') + '.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast('결과 카드 PNG 저장 완료 (1080×640)');
    });

    var btnUrl = document.createElement('button');
    btnUrl.type = 'button';
    btnUrl.id = 'ibscBtnUrl';
    btnUrl.className = 'ibsc-act';
    btnUrl.textContent = '🔗 입력값 공유 링크 복사';
    btnUrl.addEventListener('click', function () {
      var shareUrl = buildShareUrl(cfg);
      window.IB_SHARE_CARD.lastShareUrl = shareUrl;
        try { if (window.ibTrackFunnel) window.ibTrackFunnel('result_copy', { tool_slug: cfg.slug || '', method: 'share_url' }); } catch (_e) {}
      copyText(shareUrl, function () {
        showToast('입력값이 담긴 공유 링크를 복사했습니다.');
      });
    });

    var btnTxt = document.createElement('button');
    btnTxt.type = 'button';
    btnTxt.id = 'ibscBtnSummary';
    btnTxt.className = 'ibsc-act';
    btnTxt.textContent = '📋 커뮤니티 요약 복사';
    btnTxt.addEventListener('click', function () {
      var txt = buildSummaryText(cfg);
      window.IB_SHARE_CARD.lastSummaryText = txt;
        try { if (window.ibTrackFunnel) window.ibTrackFunnel('result_copy', { tool_slug: cfg.slug || '', method: 'summary_copy' }); } catch (_e) {}
      copyText(txt, function () {
        showToast('커뮤니티 붙여넣기용 요약을 복사했습니다.');
      });
    });

    var toast = document.createElement('span');
    toast.id = 'ibscToast';
    toast.className = 'ibsc-toast';
    toast.setAttribute('aria-live', 'polite');

    function showToast(msg) {
      toast.textContent = msg;
      clearTimeout(toast._t);
      toast._t = setTimeout(function () { toast.textContent = ''; }, 3600);
    }

    r2.appendChild(btnPng);
    r2.appendChild(btnUrl);
    r2.appendChild(btnTxt);
    r2.appendChild(toast);
    wrap.appendChild(r2);

    if (cfg.mountInside) {
      var box = document.querySelector(cfg.mountInside);
      if (box) { box.appendChild(wrap); }
      else if (anchor && anchor.parentNode) { anchor.parentNode.insertBefore(wrap, anchor); }
    } else if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(wrap, anchor);
    } else {
      document.body.appendChild(wrap);
    }

    // Restore URL query params immediately and once more after async renders
    restoreFromQuery(cfg);
    setTimeout(function () { restoreFromQuery(cfg); }, 450);
  }

  window.IB_SHARE_CARD = {
    version: '1.29',
    watermark: WATERMARK,
    lastPngDataUrl: '',
    lastShareUrl: '',
    lastSummaryText: '',
    renderPngDataUrl: function () {
      if (!window.IB_SHARE_CFG) return '';
      var c = renderCardCanvas(window.IB_SHARE_CFG);
      var url = c.toDataURL('image/png');
      window.IB_SHARE_CARD.lastPngDataUrl = url;
      return url;
    },
    buildShareUrl: function () {
      return window.IB_SHARE_CFG ? buildShareUrl(window.IB_SHARE_CFG) : '';
    },
    buildSummaryText: function () {
      return window.IB_SHARE_CFG ? buildSummaryText(window.IB_SHARE_CFG) : '';
    },
    mount: mount
  };

  function boot() {
    if (window.IB_SHARE_CFG) mount(window.IB_SHARE_CFG);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
