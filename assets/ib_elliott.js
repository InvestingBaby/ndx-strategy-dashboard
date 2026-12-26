/* 엘리엇 파동 찾기 (2026-12-26). 그림 표시용이며 앞날을 예측하지 않습니다.
 * 화면용: elliott(bars) → null 또는 { kind:'5'|'abc', dir:1|-1, pts:[{i,p,label,last}], text }. 확정된 꼭짓점만 쓰므로 last는 늘 false.
 * ibElliott(bars) → { ok, dir, points:[{i,d,p,label}], text }
 *   bars: 화면에 보이는 봉 배열 [{d,h,l,c}] (h·l이 없으면 c). i는 bars 안의 순서, p는 찍을 가격.
 *   dir: 'up'(오르는 5파) 또는 'down'(내리는 5파). label: '0','1'~'5', 있으면 'A','B','C'.
 * 방법: 화면 값 범위의 30%→12% 크기로 고점·저점을 나누고(큰 것 먼저), 아래 규칙을 모두 지킬 때만 돌려줍니다.
 *   2파는 1파 시작점을 넘지 않음 / 3파는 1·3·5파 중 가장 짧지 않음 / 4파는 1파 끝과 겹치지 않음
 *   3파는 1파 끝을, 5파는 3파 끝을 넘음 / A-B-C는 B가 5파 끝을 넘지 않고 C가 A 끝을 넘음
 * 아직 되돌림이 확인되지 않은 마지막 움직임은 쓰지 않습니다. 맞는 것이 없으면 ok:false, text '뚜렷한 파동 없음'. */
(function (root) {
  'use strict';
  var SIZE = [.30, .24, .19, .15, .12], MINSPAN = .3, NONE = { ok: false, dir: null, points: [], text: '뚜렷한 파동 없음' };
  function num(v) { return v !== null && v !== undefined && isFinite(v) && Number(v) > 0; }
  // 확인된 고점(1)·저점(-1)만 번갈아 돌려줌. 가격은 로그
  function pivots(H, L, th) {
    var n = H.length, out = [], dir = 0, hi = 0, lo = 0, i;
    for (i = 1; i < n; i++) {
      if (dir === 0) {
        if (H[i] > H[hi]) hi = i;
        if (L[i] < L[lo]) lo = i;
        if (hi > lo && H[hi] - L[lo] >= th) { out.push({ i: lo, t: -1, y: L[lo] }); dir = 1; }
        else if (lo > hi && H[hi] - L[lo] >= th) { out.push({ i: hi, t: 1, y: H[hi] }); dir = -1; }
      } else if (dir === 1) {
        if (H[i] >= H[hi]) hi = i;
        else if (H[hi] - L[i] >= th) { out.push({ i: hi, t: 1, y: H[hi] }); dir = -1; lo = i; }
      } else {
        if (L[i] <= L[lo]) lo = i;
        else if (H[i] - L[lo] >= th) { out.push({ i: lo, t: -1, y: L[lo] }); dir = 1; hi = i; }
      }
    }
    return out;
  }
  function impulse(q) {
    var s = q[0].t === -1 ? 1 : -1, y = q.map(function (p) { return p.y * s; });
    var w1 = y[1] - y[0], w3 = y[3] - y[2], w5 = y[5] - y[4];
    return y[2] > y[0] && y[3] > y[1] && y[4] > y[1] && y[5] > y[3] && !(w3 < w1 && w3 < w5);
  }
  function abc(q5, r) {
    var s = q5.t === 1 ? 1 : -1; // 오르는 5파 뒤에는 내리는 A-B-C
    return r.length === 3 && r[1].y * s < q5.y * s && r[2].y * s < r[0].y * s;
  }
  function ibElliott(bars) {
    if (!bars || bars.length < 30) return NONE;
    var H = [], L = [], i, k, j, ok = bars.every(function (b) { return num(b.c); });
    if (!ok) return NONE;
    bars.forEach(function (b) { H.push(Math.log(num(b.h) ? Math.max(b.h, b.c) : b.c)); L.push(Math.log(num(b.l) ? Math.min(b.l, b.c) : b.c)); });
    var range = Math.max.apply(0, H) - Math.min.apply(0, L);
    for (k = 0; k < SIZE.length; k++) {
      var P = pivots(H, L, range * SIZE[k]);
      for (j = P.length - 6; j >= 0; j--) { // 같은 크기에서는 가장 최근 것
        var q = P.slice(j, j + 6);
        if (!impulse(q)) continue;
        var r = P.slice(j + 6, j + 9), all = abc(q[5], r) ? q.concat(r) : q;
        if ((all[all.length - 1].i - q[0].i) / bars.length < MINSPAN) continue;
        var up = q[0].t === -1;
        return { ok: true, dir: up ? 'up' : 'down', points: all.map(function (p, m) { return { i: p.i, d: bars[p.i].d, p: Math.exp(p.y), label: '012345ABC'[m] }; }),
          text: (up ? '오르는' : '내리는') + ' 5파' + (all.length === 9 ? ' + A-B-C' : '') };
      }
    }
    return NONE;
  }
  function elliott(bars) {
    var r = ibElliott(bars);
    return r.ok ? { kind: r.points.length === 9 ? 'abc' : '5', dir: r.dir === 'up' ? 1 : -1, pts: r.points.map(function (q) { return { i: q.i, p: q.p, label: q.label, last: false }; }), text: r.text } : null;
  }
  root.ibElliott = ibElliott; root.elliott = elliott;
  if (typeof module !== 'undefined' && module.exports) { module.exports = ibElliott; module.exports.elliott = elliott; }
})(typeof window !== 'undefined' ? window : this);
