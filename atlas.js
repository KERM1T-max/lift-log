/*!
 * atlas.js - Lift Log muscle atlas
 * Low-poly, faceted front + rear human musculature on an astral background.
 *
 * Usage:
 *   el.innerHTML = muscleMap('Chest');            // one muscle
 *   el.innerHTML = muscleMap(['Back', 'Biceps']); // several
 *   el.innerHTML = muscleMap();                   // nothing selected
 *
 * Every clickable region (SVG groups on both figures, and the legend chips)
 * carries data-muscle="<Label>" with one of the exact labels in
 * muscleMap.MUSCLES. No event listeners are attached; the host app delegates
 * clicks by reading data-muscle. Selected regions get aria-pressed="true",
 * the class "is-on" and a glow.
 */
(function (root) {
  'use strict';

  var MUSCLES = ['Chest', 'Upper Back', 'Lats', 'Lower Back', 'Shoulders', 'Biceps', 'Triceps', 'Forearms',
    'Core', 'Quads', 'Hamstrings', 'Glutes', 'Calves'];

  // Cool cyan -> violet hue per group (degrees).
  var HUE = {
    Chest: 188, Quads: 194, Shoulders: 200, Biceps: 210, Triceps: 220,
    Forearms: 228, Hamstrings: 236, Core: 244, 'Upper Back': 254, Lats: 186, 'Lower Back': 221, Glutes: 264, Calves: 274
  };

  // Facets are drawn for the figure's right half (x >= 100, in a 200-wide
  // figure box) and mirrored around x = 100. [label, [x,y,...], shade 0..1]
  var FRONT = [
    // Chest
    ['Chest', [100, 84, 128, 82, 120, 104], 0.9],
    ['Chest', [128, 82, 146, 92, 120, 104], 0.75],
    ['Chest', [100, 84, 120, 104, 100, 118], 0.8],
    ['Chest', [120, 104, 146, 92, 142, 118], 0.6],
    ['Chest', [100, 118, 120, 104, 124, 128], 0.7],
    ['Chest', [120, 104, 142, 118, 124, 128], 0.5],
    ['Chest', [100, 118, 124, 128, 100, 130], 0.55],
    // Shoulders (anterior / lateral deltoid)
    ['Shoulders', [128, 82, 142, 76, 146, 92], 0.7],
    ['Shoulders', [142, 76, 160, 88, 146, 92], 0.9],
    ['Shoulders', [146, 92, 160, 88, 164, 110], 0.65],
    ['Shoulders', [146, 92, 164, 110, 150, 118], 0.5],
    ['Shoulders', [146, 92, 150, 118, 142, 118], 0.6],
    // Biceps
    ['Biceps', [150, 118, 164, 110, 166, 134], 0.8],
    ['Biceps', [150, 118, 166, 134, 152, 146], 0.6],
    ['Biceps', [152, 146, 166, 134, 168, 158], 0.75],
    ['Biceps', [152, 146, 168, 158, 156, 170], 0.55],
    ['Biceps', [156, 170, 168, 158, 168, 172], 0.65],
    // Triceps (long head, inner arm)
    ['Triceps', [146, 120, 150, 118, 152, 146], 0.45],
    ['Triceps', [146, 120, 152, 146, 148, 158], 0.35],
    // Forearms
    ['Forearms', [156, 170, 168, 172, 176, 196], 0.8],
    ['Forearms', [156, 170, 176, 196, 158, 200], 0.6],
    ['Forearms', [158, 200, 176, 196, 176, 222], 0.7],
    ['Forearms', [158, 200, 176, 222, 162, 240], 0.5],
    ['Forearms', [162, 240, 176, 222, 174, 242], 0.6],
    // Core (rectus abdominis, obliques, serratus)
    ['Core', [100, 132, 118, 130, 100, 148], 0.8],
    ['Core', [118, 130, 116, 148, 100, 148], 0.6],
    ['Core', [100, 150, 116, 150, 100, 168], 0.75],
    ['Core', [116, 150, 115, 168, 100, 168], 0.55],
    ['Core', [100, 170, 115, 170, 100, 188], 0.7],
    ['Core', [115, 170, 114, 188, 100, 188], 0.5],
    ['Core', [100, 190, 114, 190, 100, 214], 0.6],
    ['Core', [114, 190, 108, 208, 100, 214], 0.45],
    ['Core', [118, 130, 124, 128, 140, 136], 0.5],
    ['Core', [118, 130, 140, 136, 120, 160], 0.65],
    ['Core', [140, 136, 138, 170, 120, 160], 0.45],
    ['Core', [120, 160, 138, 170, 118, 190], 0.6],
    ['Core', [138, 170, 132, 200, 118, 190], 0.4],
    ['Core', [118, 190, 132, 200, 114, 210], 0.5],
    ['Core', [124, 128, 142, 118, 140, 136], 0.35],
    // Quads
    ['Quads', [112, 236, 136, 222, 140, 252], 0.7],
    ['Quads', [112, 236, 140, 252, 120, 270], 0.85],
    ['Quads', [104, 240, 112, 236, 120, 270], 0.5],
    ['Quads', [104, 240, 120, 270, 108, 296], 0.6],
    ['Quads', [120, 270, 140, 252, 138, 292], 0.65],
    ['Quads', [120, 270, 138, 292, 122, 308], 0.8],
    ['Quads', [108, 296, 120, 270, 122, 308], 0.55],
    ['Quads', [108, 296, 122, 308, 114, 320], 0.7],
    ['Quads', [122, 308, 138, 292, 132, 322], 0.5],
    // Calves (front view: gastrocnemius edges + tibialis)
    ['Calves', [116, 338, 134, 338, 138, 358], 0.7],
    ['Calves', [116, 338, 138, 358, 120, 370], 0.55],
    ['Calves', [114, 346, 116, 338, 120, 370], 0.45],
    ['Calves', [120, 370, 138, 358, 132, 388], 0.6],
    ['Calves', [114, 346, 120, 370, 118, 390], 0.5],
    ['Calves', [118, 390, 120, 370, 132, 388], 0.4]
  ];

  var REAR = [
    // Back (traps, rhomboids, infraspinatus, lats, erectors)
    ['Upper Back', [110, 66, 142, 76, 132, 80], 0.9],
    ['Upper Back', [100, 66, 110, 66, 100, 92], 0.8],
    ['Upper Back', [110, 66, 132, 80, 100, 92], 0.65],
    ['Upper Back', [100, 92, 132, 80, 120, 108], 0.75],
    ['Upper Back', [132, 80, 146, 92, 120, 108], 0.55],
    ['Upper Back', [120, 108, 146, 92, 142, 120], 0.85],
    ['Upper Back', [100, 92, 120, 108, 100, 120], 0.5],
    ['Lower Back', [100, 120, 120, 108, 112, 150], 0.7],
    ['Lats', [120, 108, 142, 120, 138, 146], 0.6],
    ['Lats', [120, 108, 138, 146, 112, 150], 0.8],
    ['Lats', [112, 150, 138, 146, 128, 176], 0.55],
    ['Lower Back', [100, 120, 112, 150, 100, 180], 0.45],
    ['Lower Back', [100, 180, 112, 150, 114, 196], 0.6],
    ['Lower Back', [112, 150, 128, 176, 114, 196], 0.4],
    ['Lower Back', [100, 180, 114, 196, 100, 206], 0.5],
    // Core (rear obliques)
    ['Core', [128, 176, 138, 146, 136, 200], 0.45],
    ['Core', [114, 196, 128, 176, 136, 200], 0.55],
    // Shoulders (rear deltoid)
    ['Shoulders', [132, 80, 142, 76, 146, 92], 0.6],
    ['Shoulders', [142, 76, 160, 88, 146, 92], 0.8],
    ['Shoulders', [146, 92, 160, 88, 164, 110], 0.7],
    ['Shoulders', [146, 92, 164, 110, 150, 118], 0.55],
    ['Shoulders', [146, 92, 150, 118, 142, 120], 0.5],
    // Triceps
    ['Triceps', [150, 118, 164, 110, 166, 136], 0.8],
    ['Triceps', [150, 118, 166, 136, 152, 148], 0.6],
    ['Triceps', [152, 148, 166, 136, 168, 160], 0.7],
    ['Triceps', [152, 148, 168, 160, 156, 172], 0.5],
    ['Triceps', [156, 172, 168, 160, 168, 174], 0.6],
    ['Triceps', [146, 120, 150, 118, 152, 148], 0.45],
    // Forearms
    ['Forearms', [156, 172, 168, 174, 176, 196], 0.7],
    ['Forearms', [156, 172, 176, 196, 158, 200], 0.55],
    ['Forearms', [158, 200, 176, 196, 176, 222], 0.65],
    ['Forearms', [158, 200, 176, 222, 162, 240], 0.45],
    ['Forearms', [162, 240, 176, 222, 174, 242], 0.55],
    // Glutes
    ['Glutes', [100, 206, 114, 196, 136, 200], 0.6],
    ['Glutes', [100, 206, 136, 200, 120, 224], 0.75],
    ['Glutes', [136, 200, 142, 226, 120, 224], 0.55],
    ['Glutes', [100, 206, 120, 224, 100, 240], 0.65],
    ['Glutes', [120, 224, 142, 226, 136, 246], 0.85],
    ['Glutes', [100, 240, 120, 224, 116, 252], 0.5],
    ['Glutes', [120, 224, 136, 246, 116, 252], 0.7],
    // Hamstrings
    ['Hamstrings', [104, 252, 116, 252, 108, 284], 0.55],
    ['Hamstrings', [116, 252, 136, 246, 124, 280], 0.75],
    ['Hamstrings', [116, 252, 124, 280, 108, 284], 0.6],
    ['Hamstrings', [124, 280, 136, 246, 140, 276], 0.5],
    ['Hamstrings', [108, 284, 124, 280, 114, 318], 0.7],
    ['Hamstrings', [124, 280, 140, 276, 132, 320], 0.6],
    ['Hamstrings', [114, 318, 124, 280, 132, 320], 0.45],
    // Calves (gastrocnemius)
    ['Calves', [116, 336, 134, 336, 140, 356], 0.8],
    ['Calves', [116, 336, 140, 356, 124, 362], 0.6],
    ['Calves', [112, 350, 116, 336, 124, 362], 0.7],
    ['Calves', [124, 362, 140, 356, 134, 384], 0.5],
    ['Calves', [112, 350, 124, 362, 120, 388], 0.55],
    ['Calves', [120, 388, 124, 362, 134, 384], 0.65]
  ];

  // Non-muscle silhouette (head, neck, hands, knees, feet, pelvis), right half.
  var HEAD = [100, 14, 114, 20, 120, 36, 116, 52, 106, 62, 100, 64];
  var HAND = [162, 240, 174, 242, 180, 262, 170, 272, 160, 258];
  var BASE_FRONT = [
    HEAD,
    [100, 62, 106, 62, 112, 70, 142, 76, 128, 82, 100, 84],
    HAND,
    [100, 214, 114, 210, 132, 200, 136, 222, 112, 236, 104, 240, 100, 236],
    [114, 320, 132, 322, 134, 338, 116, 338],
    [118, 390, 132, 388, 142, 404, 116, 406]
  ];
  var BASE_REAR = [
    HEAD,
    [100, 62, 106, 62, 110, 66, 100, 66],
    HAND,
    [114, 318, 132, 320, 134, 336, 116, 336],
    [120, 388, 134, 384, 140, 404, 118, 404]
  ];

  var uidCounter = 0;

  function mirror(pts) {
    var out = [];
    for (var i = 0; i < pts.length; i += 2) out.push(200 - pts[i], pts[i + 1]);
    return out;
  }

  function ptsStr(pts) {
    var s = [];
    for (var i = 0; i < pts.length; i += 2) s.push(pts[i] + ',' + pts[i + 1]);
    return s.join(' ');
  }

  function normalize(selected) {
    var map = {};
    if (selected == null) return map;
    var list = Array.isArray(selected) ? selected : String(selected).split(',');
    for (var i = 0; i < list.length; i++) {
      var key = String(list[i]).trim().toLowerCase();
      for (var j = 0; j < MUSCLES.length; j++) {
        if (MUSCLES[j].toLowerCase() === key) map[MUSCLES[j]] = true;
      }
    }
    return map;
  }

  function facetFill(muscle, shade, on) {
    var h = HUE[muscle];
    var light = on ? 50 + shade * 24 : 24 + shade * 24;
    var sat = on ? 96 : 68;
    var alpha = on ? 0.98 : 0.9;
    return 'hsla(' + h + ',' + sat + '%,' + light.toFixed(1) + '%,' + alpha + ')';
  }

  function stars(w, h, count, seed) {
    var s = seed;
    function rnd() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    var pts = [];
    var out = '';
    for (var i = 0; i < count; i++) {
      var x = (rnd() * w).toFixed(1);
      var y = (rnd() * h).toFixed(1);
      var r = (0.3 + rnd() * 0.9).toFixed(2);
      var o = (0.25 + rnd() * 0.65).toFixed(2);
      var tint = rnd() > 0.7 ? '#c9b8ff' : (rnd() > 0.5 ? '#a8f0ff' : '#ffffff');
      pts.push([x, y]);
      out += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + tint + '" opacity="' + o + '"/>';
    }
    // A few faint constellation strands.
    var lines = '';
    for (var k = 0; k + 1 < pts.length && k < 18; k += 3) {
      lines += '<line x1="' + pts[k][0] + '" y1="' + pts[k][1] + '" x2="' + pts[k + 1][0] +
        '" y2="' + pts[k + 1][1] + '"/>';
    }
    return '<g stroke="rgba(150,190,255,.10)" stroke-width=".5">' + lines + '</g>' + out;
  }

  function figure(facets, base, dx, sel, anySel, uid, caption) {
    var groups = {};
    var order = [];
    for (var i = 0; i < facets.length; i++) {
      var m = facets[i][0];
      if (!groups[m]) { groups[m] = []; order.push(m); }
      groups[m].push(facets[i]);
    }

    var out = '<g transform="translate(' + dx + ',6)">';
    // Orbit rings behind the figure.
    out += '<ellipse cx="100" cy="212" rx="94" ry="204" fill="url(#' + uid + '-halo)"/>' +
      '<ellipse cx="100" cy="212" rx="90" ry="198" fill="none" stroke="rgba(120,200,255,.10)" stroke-dasharray="2 6"/>' +
      '<ellipse cx="100" cy="404" rx="56" ry="8" fill="none" stroke="rgba(160,140,255,.22)"/>' +
      '<ellipse cx="100" cy="404" rx="36" ry="5" fill="rgba(120,200,255,.08)"/>';

    // Silhouette base.
    out += '<g fill="#111936" stroke="rgba(140,190,255,.22)" stroke-width=".6" stroke-linejoin="round">';
    for (var b = 0; b < base.length; b++) {
      out += '<polygon points="' + ptsStr(base[b]) + '"/><polygon points="' + ptsStr(mirror(base[b])) + '"/>';
    }
    out += '</g>';

    // Muscle groups.
    for (var g = 0; g < order.length; g++) {
      var name = order[g];
      var on = !!sel[name];
      var cls = 'llatlas-m' + (on ? ' is-on' : '') + (anySel && !on ? ' is-dim' : '');
      out += '<g class="' + cls + '" data-muscle="' + name + '" role="button" tabindex="0" aria-label="' +
        name + ' (' + caption.toLowerCase() + ')" aria-pressed="' + on + '"' +
        (on ? ' filter="url(#' + uid + '-glow)"' : '') + '><title>' + name + '</title>';
      var list = groups[name];
      for (var f = 0; f < list.length; f++) {
        var shade = list[f][2];
        out += '<polygon points="' + ptsStr(list[f][1]) + '" fill="' + facetFill(name, shade, on) + '"/>';
        out += '<polygon points="' + ptsStr(mirror(list[f][1])) + '" fill="' +
          facetFill(name, Math.min(1, shade + 0.08), on) + '"/>';
      }
      out += '</g>';
    }

    out += '<text x="100" y="426" text-anchor="middle" class="llatlas-cap">' + caption + '</text>';
    out += '</g>';
    return out;
  }

  var CSS =
    '.llatlas{position:relative;box-sizing:border-box;width:100%;max-width:980px;margin:0 auto;' +
    'padding:clamp(12px,2.4vw,24px);border-radius:20px;overflow:hidden;color:#d6e4ff;' +
    'background:radial-gradient(120% 80% at 50% 0%,#18205046 0%,transparent 60%),' +
    'radial-gradient(90% 70% at 85% 100%,#3a1f6b33 0%,transparent 60%),' +
    'linear-gradient(180deg,#0b0f26 0%,#06071a 55%,#04050f 100%);' +
    'border:1px solid rgba(130,170,255,.16);font:500 13px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}' +
    '.llatlas *{box-sizing:border-box}' +
    '.llatlas-svg{display:block;width:100%;height:auto;max-height:78vh;margin:0 auto}' +
    '.llatlas-m{cursor:pointer;outline:none;transition:opacity .2s ease,filter .2s ease}' +
    '.llatlas-m polygon{stroke:rgba(190,235,255,.28);stroke-width:.5;stroke-linejoin:round;transition:fill .2s ease}' +
    '.llatlas-m.is-on polygon{stroke:rgba(235,250,255,.75);stroke-width:.7}' +
    '.llatlas-m.is-dim{opacity:.5}' +
    '.llatlas-m:hover{opacity:1;filter:brightness(1.35)}' +
    '.llatlas-m:focus-visible polygon{stroke:#ffffff;stroke-width:1.4}' +
    '.llatlas-cap{fill:rgba(170,200,255,.6);font-size:9px;letter-spacing:.32em;font-weight:600}' +
    '.llatlas-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:clamp(8px,1.6vw,16px)}' +
    '.llatlas-chip{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border-radius:999px;' +
    'border:1px solid rgba(140,180,255,.22);background:rgba(16,22,52,.72);color:#c9d8f5;font:inherit;' +
    'cursor:pointer;transition:background .2s ease,border-color .2s ease,color .2s ease}' +
    '.llatlas-chip i{width:10px;height:10px;transform:rotate(45deg);border-radius:2px;flex:none}' +
    '.llatlas-chip:hover{border-color:rgba(160,220,255,.55);color:#fff}' +
    '.llatlas-chip:focus-visible{outline:2px solid #8fe9ff;outline-offset:2px}' +
    '.llatlas-chip.is-on{color:#fff;border-color:rgba(170,235,255,.85);' +
    'background:linear-gradient(135deg,rgba(40,200,240,.28),rgba(140,90,255,.30))}' +
    '@media (max-width:520px){.llatlas-chip{padding:0 11px;font-size:12px}.llatlas-legend{gap:6px}}' +
    '@media (prefers-reduced-motion:reduce){.llatlas-m,.llatlas-m polygon,.llatlas-chip{transition:none}}';

  /**
   * @param {string|string[]} [selected] Label(s) to highlight, e.g. 'Chest' or
   *   ['Back','Biceps'] or 'Back,Biceps'. Case-insensitive; unknown labels ignored.
   * @returns {string} Self-contained HTML (style + SVG + legend).
   */
  function muscleMap(selected) {
    var sel = normalize(selected);
    var selList = [];
    for (var i = 0; i < MUSCLES.length; i++) if (sel[MUSCLES[i]]) selList.push(MUSCLES[i]);
    var anySel = selList.length > 0;
    var uid = 'lla' + (++uidCounter);

    var defs = '<defs>' +
      '<radialGradient id="' + uid + '-halo" cx="50%" cy="42%" r="60%">' +
      '<stop offset="0%" stop-color="#2a3d8a" stop-opacity=".30"/>' +
      '<stop offset="55%" stop-color="#3b2a7a" stop-opacity=".12"/>' +
      '<stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      '<filter id="' + uid + '-glow" x="-40%" y="-40%" width="180%" height="180%">' +
      '<feGaussianBlur in="SourceGraphic" stdDeviation="3.2" result="b"/>' +
      '<feColorMatrix in="b" type="matrix" values="0 0 0 0 .45  0 0 0 0 .9  0 0 0 0 1  0 0 0 1 0" result="c"/>' +
      '<feMerge><feMergeNode in="c"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '</defs>';

    var svg = '<svg class="llatlas-svg" viewBox="0 0 440 440" xmlns="http://www.w3.org/2000/svg" ' +
      'role="group" aria-label="Muscle atlas, front and rear">' + defs +
      '<g aria-hidden="true">' + stars(440, 440, 90, 7) + '</g>' +
      figure(FRONT, BASE_FRONT, 12, sel, anySel, uid, 'FRONT') +
      figure(REAR, BASE_REAR, 228, sel, anySel, uid, 'REAR') +
      '</svg>';

    var legend = '<div class="llatlas-legend" role="group" aria-label="Muscle groups">';
    for (var j = 0; j < MUSCLES.length; j++) {
      var m = MUSCLES[j];
      var on = !!sel[m];
      legend += '<button type="button" class="llatlas-chip' + (on ? ' is-on' : '') + '" data-muscle="' + m +
        '" aria-pressed="' + on + '"><i style="background:hsl(' + HUE[m] + ',88%,60%)"></i>' + m + '</button>';
    }
    legend += '</div>';

    return '<div class="llatlas" data-selected="' + selList.join(',') + '"><style>' + CSS + '</style>' +
      svg + legend + '</div>';
  }

  muscleMap.MUSCLES = MUSCLES.slice();

  if (typeof module !== 'undefined' && module.exports) module.exports = muscleMap;
  if (root) root.muscleMap = muscleMap;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
