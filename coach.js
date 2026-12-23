/*
 * coach.js — Lift Log next-session engine.
 * No dependencies, no DOM. Exposes a global nextLift(); also module.exports for Node.
 *
 * nextLift(h, c, unit) -> { w, r, note, last, flag }
 *   h    : chronological history [{ date, sets: [{ w, r }] }] (only what the user entered)
 *   c    : { sets, repMin, repMax, inc }  (planned working sets, rep range, load step)
 *   unit : display string, e.g. "kg" or "lb"
 *
 *   w    : suggested load for the working sets next session, or for the top set when the
 *          last session was a pyramid / top-set session (null when there is no history)
 *   r    : target reps
 *   note : short rationale
 *   last : summary of the last logged session's sets at the top load (null when none)
 *   flag : new | partial | deload | stall | hold | increase | reps
 *
 * Rules, in priority order:
 *   1. No usable history          -> "new": start conservative at repMin.
 *   2. Far below repMin (>=3 reps) -> "deload": drop to the load estimated for repMin.
 *   3. Last session partial       -> "partial": repeat the load, finish all sets first.
 *   4. Stalled (3 full sessions at the same load, reps not rising) -> "stall": -10% and rebuild.
 *   5. Just below repMin          -> "hold": same load, aim for one more rep.
 *   6. All planned sets at repMax -> "increase": add one step (double progression).
 *   7. Estimated strength down 3 sessions running -> "hold": match last session.
 *   8. Otherwise                  -> "reps": same load, +1 rep on the weakest set.
 *
 * Reference set: the heaviest set in the session; ties go to the set with more reps.
 * Its load is the session's top load. Back-off and light sets never set the target.
 * Straight sets: at least the planned number of sets at the top load. Judged on the weakest
 *   of the best planned sets at that load (double progression).
 * Top-set mode (pyramids, top set + back-offs): fewer sets at the top load. Judged on the
 *   reference set alone. The session is complete when it holds the planned number of working
 *   sets of any load (warm-ups excluded).
 * Warm-ups: sets entered before the first top-load set and lighter than 85% of it.
 * Light back-offs: sets entered after the first top-load set and lighter than 85% of it.
 *   They count as work done but are ignored for the target and the strength estimate.
 * Zero external load (bodyweight): reps carry progress; e1RM is replaced by best reps.
 * Negative loads (machine assistance) progress toward zero by +inc.
 */
(function (root) {
  'use strict';

  var EPS = 1e-9;
  var WARMUP_RATIO = 0.85;

  function num(x) {
    var n = typeof x === 'string' ? parseFloat(x) : x;
    return typeof n === 'number' && isFinite(n) ? n : NaN;
  }
  function dp(x) { return Number(x.toFixed(3)); }
  function fmt(x) { return String(dp(x)); }
  function clamp(x, lo, hi) { return Math.min(hi, Math.max(lo, x)); }
  function roundTo(x, inc) { return dp(Math.round(x / inc) * inc); }
  function floorTo(x, inc) { return dp(Math.floor(x / inc + EPS) * inc); }
  function sum(a, b) { return a + b; }
  function plural(n, word) { return n + ' ' + word + (n > 1 ? 's' : ''); }

  // Epley estimate; for zero/negative load use reps as the strength score.
  function e1rm(w, r) { return w > 0 ? w * (1 + r / 30) : r; }
  function weightFor(e1, r) { return e1 / (1 + r / 30); }
  function repsAt(e1, w) { return w > 0 ? Math.floor(30 * (e1 / w - 1) + EPS) : Infinity; }

  function config(c, unit) {
    c = c || {};
    var sets = Math.round(num(c.sets));
    var lo = Math.round(num(c.repMin));
    var hi = Math.round(num(c.repMax));
    var inc = num(c.inc);
    if (!(sets >= 1)) sets = 3;
    if (!(lo >= 1)) lo = 8;
    if (!(hi >= 1)) hi = Math.max(lo, 12);
    if (lo > hi) { var t = lo; lo = hi; hi = t; }
    if (!(inc > 0)) inc = /lb/i.test(unit) ? 5 : 2.5;
    return { sets: sets, repMin: lo, repMax: hi, inc: inc };
  }

  // Sort by date when every date parses; otherwise trust the given order.
  function ordered(h) {
    if (!Array.isArray(h)) return [];
    var list = h.map(function (s, i) {
      return { s: s, i: i, t: Date.parse(s && s.date) };
    });
    var dated = list.every(function (x) { return !isNaN(x.t); });
    if (dated) list.sort(function (a, b) { return a.t - b.t || a.i - b.i; });
    return list.map(function (x) { return x.s; });
  }

  function summarize(s, cf) {
    var raw = s && Array.isArray(s.sets) ? s.sets : [];
    var sets = [], i, w, r;
    for (i = 0; i < raw.length; i++) {
      if (!raw[i]) continue;
      w = num(raw[i].w);
      r = Math.floor(num(raw[i].r));
      if (!(r >= 1)) continue;
      sets.push({ w: isNaN(w) ? 0 : w, r: r });
    }
    if (!sets.length) return null;

    // Reference set: heaviest load, ties go to more reps.
    var ref = sets[0];
    for (i = 1; i < sets.length; i++) {
      if (sets[i].w > ref.w + EPS || (Math.abs(sets[i].w - ref.w) < EPS && sets[i].r > ref.r)) ref = sets[i];
    }
    var top = ref.w;

    var shown = [], warm = 0, back = 0, work = 0, seenTop = false, best = -Infinity;
    for (i = 0; i < sets.length; i++) {
      var x = sets[i];
      var atTop = Math.abs(x.w - top) < EPS;
      if (atTop) seenTop = true;
      if (top > 0 && x.w < top * WARMUP_RATIO - EPS) {
        if (!seenTop) { warm++; continue; }
        back++; work++; continue;          // light back-off: work done, never the target
      }
      work++;
      best = Math.max(best, e1rm(x.w, x.r));
      if (atTop) shown.push(x.r);
    }

    var straight = shown.length >= cf.sets;
    var counted = straight
      ? shown.slice().sort(function (a, b) { return b - a; }).slice(0, cf.sets)
      : [ref.r];

    return {
      date: s.date,
      top: top,
      shown: shown,                       // top-load reps in entered order
      count: shown.length,
      straight: straight,                 // false = top-set mode (pyramid, top set + back-offs)
      min: Math.min.apply(null, counted), // weakest planned set, or the reference set
      score: counted.reduce(sum, 0),
      full: straight || work >= cf.sets,
      work: work,
      warm: warm,
      back: back,
      e1: best
    };
  }

  function nextLift(h, c, unit) {
    unit = unit == null ? '' : String(unit);
    var cf = config(c, unit);
    var u = unit ? ' ' + unit : '';
    var range = cf.repMin === cf.repMax ? String(cf.repMin) : cf.repMin + '-' + cf.repMax;

    var hist = [];
    ordered(h).forEach(function (s) {
      var x = summarize(s, cf);
      if (x) hist.push(x);
    });

    if (!hist.length) {
      return {
        w: null, r: cf.repMin, last: null, flag: 'new',
        note: 'No history yet. Pick a load you could lift about ' + cf.repMax +
          ' times, do ' + cf.sets + 'x' + cf.repMin + ' and log it.'
      };
    }

    var L = hist[hist.length - 1];
    var W = L.top, inc = cf.inc, min = L.min, loaded = W > 0;
    var last = (L.date ? L.date + ': ' : '') + fmt(W) + u + ' x ' + L.shown.join('/');

    // Recent trend in estimated strength (up to 4 sessions).
    var tw = hist.slice(-4), trend = '';
    if (tw.length >= 2 && tw[0].e1 > 0) {
      var pct = (tw[tw.length - 1].e1 / tw[0].e1 - 1) * 100;
      trend = ' Trend ' + (pct >= 0 ? '+' : '') + pct.toFixed(1) + '% over ' + tw.length + ' sessions.';
    }

    // Three sessions of falling estimated strength, at least 3% overall.
    var t3 = hist.slice(-3);
    var declining = t3.length === 3 && t3[2].e1 < t3[1].e1 && t3[1].e1 < t3[0].e1 &&
      t3[2].e1 < t3[0].e1 * 0.97;

    // Stall: last 3 full sessions in the current run at this load, judged the same way,
    // did not add reps. A heavier top load starts a new run.
    var run = [];
    for (var i = hist.length - 1; i >= 0 && Math.abs(hist[i].top - W) < EPS; i--) {
      if (!hist[i].full) continue;
      if (hist[i].straight !== L.straight) break;
      run.unshift(hist[i]);
    }
    var stalled = run.length >= 3 && run[run.length - 1].score <= run[run.length - 3].score;

    function out(w, r, flag, note) {
      if (L.warm) note += ' (' + plural(L.warm, 'warm-up set') + ' ignored.)';
      if (L.back) note += ' (' + plural(L.back, 'light back-off set') + ' ignored.)';
      return { w: dp(w), r: r, note: note, last: last, flag: flag };
    }
    var at = ' at ' + fmt(W) + u;
    var judged = L.straight ? 'weakest set' : 'top set';

    // 1. Far below the rep range: load is too heavy.
    if (min <= cf.repMin - 3) {
      if (loaded) {
        var dw = Math.max(0, floorTo(weightFor(L.e1, cf.repMin), inc));
        if (dw >= W - EPS) dw = Math.max(0, W - inc);
        return out(dw, cf.repMin, 'deload', L.straight
          ? 'Only ' + min + ' reps' + at + ', well under ' + range +
            '. Drop to ' + fmt(dw) + u + ' and build back up.' + trend
          : 'Top set ' + fmt(W) + u + ' x ' + min + ' is under ' + range +
            '. Work at ' + fmt(dw) + u + ' for ' + cf.repMin + ' (estimated from the top set).' + trend);
      }
      if (W < 0) {
        return out(W - inc, cf.repMin, 'deload',
          'Only ' + min + ' reps' + at + '. Use ' + fmt(inc) + u + ' more assistance.' + trend);
      }
      return out(W, min + 1, 'hold',
        'Only ' + min + ' reps with no external load. Aim for ' + (min + 1) +
        ' per set, or use an easier variation.' + trend);
    }

    // 2. Partial session: repeat before progressing.
    if (!L.full) {
      return out(W, clamp(min, cf.repMin, cf.repMax), 'partial',
        'Last session was partial (' + L.work + '/' + cf.sets + ' working sets, top set' + at +
        '). Repeat the load and complete all sets before progressing.');
    }

    // 3. Stall at the same load.
    if (stalled && min < cf.repMax) {
      if (loaded) {
        var sw = roundTo(W * 0.9, inc);
        if (sw >= W - EPS) sw = W - inc;
        sw = Math.max(0, sw);
        var sr = sw > 0 ? clamp(repsAt(L.e1, sw), cf.repMin, cf.repMax) : cf.repMax;
        return out(sw, sr, 'stall',
          'No rep gains in 3 sessions' + at + '. Reset about 10% to ' + fmt(sw) + u +
          ' and progress again.' + trend);
      }
      if (W < 0) {
        return out(W - inc, cf.repMin, 'stall',
          'No rep gains in 3 sessions' + at + '. Add ' + fmt(inc) + u +
          ' assistance and rebuild.' + trend);
      }
      return out(W, min, 'stall',
        'Reps flat for 3 sessions with no external load. Change tempo, rest or variation.' + trend);
    }

    // 4. Just under the range: stay and add a rep.
    if (min < cf.repMin) {
      var hr = Math.min(cf.repMin, min + 1);
      return out(W, hr, 'hold',
        min + ' reps' + at + ' is just under ' + range + '. Stay and aim for ' + hr + '.' + trend);
    }

    // 5. All planned sets (or the top set) at the top of the range: add load.
    if (min >= cf.repMax) {
      var nw = dp(W + inc);
      if (!loaded && W === 0) {
        return out(nw, cf.repMin, 'increase',
          cf.repMax + '+ reps on all sets. Add ' + fmt(inc) + u +
          ' of external load (belt or vest); if you cannot, keep adding reps.' + trend);
      }
      var nr = nw > 0
        ? clamp(repsAt(e1rm(W, min), nw) - 1, cf.repMin, cf.repMax)
        : cf.repMin;
      return out(nw, nr, 'increase',
        'Hit ' + cf.repMax + '+ ' + (L.straight ? 'on all ' + cf.sets + ' sets' : 'on your top set') +
        at + '. Add ' + fmt(inc) + u + ' and aim for ' + nr + '.' + trend);
    }

    // 6. Strength trending down: match, do not push.
    if (declining) {
      return out(W, min, 'hold',
        'Estimated strength down 3 sessions running. Match ' + min + ' reps' + at +
        ' and prioritise recovery.' + trend);
    }

    // 7. Double progression inside the range.
    var tr = Math.min(cf.repMax, min + 1);
    return out(W, tr, 'reps',
      'Same load; ' + judged + ' was ' + min + '. Aim for ' + tr +
      (L.straight ? ' on every set. Add load once all sets reach ' : ' on your top set. Add load once it reaches ') +
      cf.repMax + '.' + trend);
  }

  root.nextLift = nextLift;
  if (typeof module === 'object' && module && module.exports) module.exports = { nextLift: nextLift };
})(typeof globalThis !== 'undefined' ? globalThis : this);
