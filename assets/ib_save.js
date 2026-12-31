/* InvestingBaby #066 Serverless LocalStorage Save MVP (v1.31 · 2026-12-31)
 * - 브라우저 로컬 전용(서버 전송 0바이트 · PII 전송 0건)
 * - 최대 5개 조건 저장 / 재방문 불러오기 / 직전 저장 대비 변화 뱃지 / 삭제
 * - GA4 5단계 퍼널 이벤트 연동 (tool_slug, method만 전송 — 금액·연봉·세액 등 PII 0건)
 */
(function () {
  'use strict';
  if (window.__IB_SAVE_MVP_V131__) return;
  window.__IB_SAVE_MVP_V131__ = true;

  var MAX_SLOTS = 5;
  var pathname = (window.location.pathname || '/').replace(/\/index\.html$/i, '/');
  var slug = pathname.replace(/^\/|\/$/g, '') || 'home';
  var EXCLUDED = /^(home|about|contact|privacy|terms|guide|calculators|links|404|wall-st-.*|assets\/games.*)$/i;
  if (EXCLUDED.test(slug) || pathname.indexOf('/guide/') === 0 || document.getElementById('ibHome') || document.getElementById('tab-bt')) return;

  var STORAGE_KEY = 'ib_saved_v1_' + slug.replace(/[^a-z0-9_-]/gi, '_');

  function safeTrack(ev, params) {
    try {
      if (typeof window.ibTrackFunnel === 'function') {
        window.ibTrackFunnel(ev, params);
      } else if (typeof window.ibTrackEvent === 'function') {
        window.ibTrackEvent(ev, params);
      }
    } catch (_e) {}
  }

  function loadList() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.slice(0, MAX_SLOTS) : [];
    } catch (_e) {
      return [];
    }
  }

  function saveList(arr) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify((arr || []).slice(0, MAX_SLOTS)));
      return true;
    } catch (_e) {
      return false;
    }
  }

  function collectInputs() {
    var data = {};
    var nodes = document.querySelectorAll('main input[id], main select[id], .wrap input[id], .wrap select[id], .container input[id], .container select[id], input[id], select[id]');
    var seen = {};
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.id || seen[el.id]) continue;
      if (el.closest && el.closest('#ibSaveBar, header, nav, footer')) continue;
      var t = (el.type || '').toLowerCase();
      if (t === 'hidden' || t === 'submit' || t === 'button' || t === 'file' || t === 'password') continue;
      seen[el.id] = 1;
      if (t === 'checkbox' || t === 'radio') {
        data[el.id] = { type: t, checked: Boolean(el.checked) };
      } else {
        data[el.id] = { type: t || 'text', value: String(el.value || '') };
      }
    }
    return data;
  }

  function extractPrimaryKpi() {
    var selectors = [
      '#verdictOut',
      '[data-ib-kpi="primary"]',
      '.kpi-val',
      '.kpi-num',
      '.res-val',
      '.result-num',
      '.big-num',
      '.metric-val',
      '.stat-val'
    ];
    for (var i = 0; i < selectors.length; i++) {
      var el = document.querySelector(selectors[i]);
      if (el && el.textContent) {
        var txt = el.textContent.replace(/\s+/g, ' ').trim();
        if (txt && txt !== '-' && txt.length <= 42) return txt;
      }
    }
    return '';
  }

  function applyInputs(savedInputs) {
    if (!savedInputs || typeof savedInputs !== 'object') return 0;
    var count = 0;
    Object.keys(savedInputs).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var entry = savedInputs[id];
      if (entry && (entry.type === 'checkbox' || entry.type === 'radio')) {
        el.checked = Boolean(entry.checked);
      } else if (entry && typeof entry.value === 'string') {
        el.value = entry.value;
      }
      try {
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      } catch (_e) {}
      count++;
    });
    return count;
  }

  function todayStr() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function injectCss() {
    if (document.getElementById('ibSaveMvpCss')) return;
    var st = document.createElement('style');
    st.id = 'ibSaveMvpCss';
    st.textContent = [
      '.ib-save-bar{margin:14px 0 18px;padding:12px 14px;border-radius:14px;border:1px solid rgba(56,189,248,.26);background:rgba(15,23,42,.82);color:#e2e8f0;font-family:inherit;box-sizing:border-box;max-width:100%;}',
      'html.light .ib-save-bar{background:#f8fafc;border-color:#cbd5e1;color:#0f172a;}',
      '.ib-save-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}',
      '.ib-save-title{font-size:13px;font-weight:700;display:flex;align-items:center;gap:6px;flex-wrap:wrap;}',
      '.ib-save-sub{font-size:11.5px;color:#94a3b8;font-weight:500;}',
      'html.light .ib-save-sub{color:#475569;}',
      '.ib-save-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}',
      '.ib-save-btn{appearance:none;border:1px solid rgba(56,189,248,.45);background:rgba(56,189,248,.14);color:#e0f2fe;font-size:12px;font-weight:700;padding:6px 11px;border-radius:8px;cursor:pointer;line-height:1.2;transition:background .15s;}',
      '.ib-save-btn:hover{background:#0284c7;color:#fff;border-color:#0284c7;}',
      'html.light .ib-save-btn{background:#e0f2fe;color:#0369a1;border-color:#7dd3fc;}',
      'html.light .ib-save-btn:hover{background:#0284c7;color:#fff;}',
      '.ib-save-list{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px;}',
      '.ib-save-chip{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border-radius:8px;background:rgba(30,41,59,.9);border:1px solid rgba(148,163,184,.28);font-size:11.5px;color:#cbd5e1;max-width:100%;}',
      'html.light .ib-save-chip{background:#ffffff;border-color:#cbd5e1;color:#1e293b;}',
      '.ib-save-load{appearance:none;border:0;background:transparent;color:inherit;font:inherit;font-weight:600;cursor:pointer;padding:0;text-align:left;}',
      '.ib-save-load:hover{color:#38bdf8;}',
      '.ib-save-del{appearance:none;border:0;background:rgba(244,63,94,.16);color:#fda4af;border-radius:5px;padding:1px 6px;font-size:11px;font-weight:700;cursor:pointer;line-height:1.3;}',
      'html.light .ib-save-del{background:#ffe4e6;color:#be123c;}',
      '.ib-save-diff{margin-top:8px;font-size:11.5px;color:#34d399;background:rgba(16,185,129,.12);border:1px solid rgba(16,185,129,.28);border-radius:8px;padding:6px 10px;display:none;}',
      'html.light .ib-save-diff{color:#047857;background:#ecfdf5;border-color:#a7f3d0;}'
    ].join('');
    document.head.appendChild(st);
  }

  function findMountTarget() {
    var candidates = [
      document.getElementById('ibTrustUxBadge'),
      document.querySelector('main h1'),
      document.querySelector('.hero h1'),
      document.querySelector('h1')
    ];
    for (var i = 0; i < candidates.length; i++) {
      if (candidates[i] && candidates[i].parentNode) return candidates[i];
    }
    return null;
  }

  function mount() {
    if (document.getElementById('ibSaveBar')) return;
    var inputs = collectInputs();
    if (Object.keys(inputs).length < 1) return;
    var target = findMountTarget();
    if (!target) return;

    injectCss();
    var bar = document.createElement('section');
    bar.id = 'ibSaveBar';
    bar.className = 'ib-save-bar';
    bar.setAttribute('aria-label', '내 조건 브라우저 저장');
    bar.innerHTML =
      '<div class="ib-save-top">' +
        '<div class="ib-save-title">' +
          '<span>내 조건 저장 (최대 5개)</span>' +
          '<span class="ib-save-sub" id="ibSaveStatus">브라우저 로컬 저장 · 서버 전송 없음</span>' +
        '</div>' +
        '<div class="ib-save-actions">' +
          '<button type="button" class="ib-save-btn" id="ibSaveNowBtn">현재 조건 저장</button>' +
        '</div>' +
      '</div>' +
      '<div class="ib-save-list" id="ibSaveList"></div>' +
      '<div class="ib-save-diff" id="ibSaveDiff"></div>';

    if (target.nextSibling) {
      target.parentNode.insertBefore(bar, target.nextSibling);
    } else {
      target.parentNode.appendChild(bar);
    }

    var statusEl = document.getElementById('ibSaveStatus');
    var listEl = document.getElementById('ibSaveList');
    var diffEl = document.getElementById('ibSaveDiff');
    var saveBtn = document.getElementById('ibSaveNowBtn');

    function render() {
      var list = loadList();
      if (statusEl) {
        statusEl.textContent = list.length
          ? ('저장 ' + list.length + '/' + MAX_SLOTS + ' · 최근 ' + (list[0].savedAt || todayStr()))
          : '브라우저 로컬 저장 · 서버 전송 없음';
      }
      if (!listEl) return;
      listEl.innerHTML = '';
      list.forEach(function (item, idx) {
        var chip = document.createElement('span');
        chip.className = 'ib-save-chip';
        var loadBtn = document.createElement('button');
        loadBtn.type = 'button';
        loadBtn.className = 'ib-save-load';
        loadBtn.textContent = '#' + (idx + 1) + ' ' + item.label + (item.kpi ? (' · ' + item.kpi) : '');
        loadBtn.addEventListener('click', function () {
          var prevKpi = extractPrimaryKpi();
          applyInputs(item.inputs);
          setTimeout(function () {
            var nowKpi = extractPrimaryKpi();
            if (diffEl) {
              diffEl.style.display = 'block';
              if (item.kpi && nowKpi && item.kpi !== nowKpi) {
                diffEl.textContent = '불러오기 완료 (' + item.savedAt + ') · 저장 당시 ' + item.kpi + ' → 현재 ' + nowKpi;
              } else {
                diffEl.textContent = '불러오기 완료 (' + item.savedAt + ' 저장 조건 적용' + (prevKpi && nowKpi && prevKpi !== nowKpi ? ' · 직전 화면 대비 갱신됨' : '') + ')';
              }
            }
          }, 60);
          safeTrack('tool_complete', { tool_slug: slug, trigger: 'local_load' });
        });

        var delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'ib-save-del';
        delBtn.setAttribute('aria-label', '저장 조건 삭제');
        delBtn.textContent = '×';
        delBtn.addEventListener('click', function () {
          var next = loadList();
          next.splice(idx, 1);
          saveList(next);
          if (diffEl) diffEl.style.display = 'none';
          render();
        });

        chip.appendChild(loadBtn);
        chip.appendChild(delBtn);
        listEl.appendChild(chip);
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        var list = loadList();
        var now = todayStr();
        var entry = {
          id: String(Date.now()),
          label: now.slice(5),
          savedAt: now,
          kpi: extractPrimaryKpi(),
          inputs: collectInputs()
        };
        list.unshift(entry);
        if (list.length > MAX_SLOTS) list = list.slice(0, MAX_SLOTS);
        saveList(list);
        if (diffEl) {
          diffEl.style.display = 'block';
          diffEl.textContent = '현재 조건이 브라우저에 저장되었습니다 (' + now + ' · 서버 전송 0바이트).';
        }
        render();
        safeTrack('result_copy', { tool_slug: slug, method: 'local_save' });
      });
    }

    render();
  }

  window.IB_SAVE_MVP = {
    version: '1.31',
    slug: slug,
    loadList: loadList,
    mount: mount
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(mount, 80); });
  } else {
    setTimeout(mount, 80);
  }
})();
