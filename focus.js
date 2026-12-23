/*
 * focus.js — Lift Log muscle focus graphics
 * ------------------------------------------------------------------
 * Standalone, no dependencies.
 *
 *   muscleFocus(label) -> HTML string
 *
 * Returns an inline, responsive SVG close-up of one muscle group in the
 * low-poly "astral" style, plus a numbered scientific key. Every facet
 * starts scattered off-canvas, swarms in an orbit, then merges into the
 * anatomy when the HTML is inserted into the DOM (pure CSS, so simply
 * re-inserting the string replays the animation). Honors
 * prefers-reduced-motion: no swarm, no draw-on, figure shown at rest.
 *
 * Supported labels (case/spacing-insensitive, common aliases accepted):
 *   Chest, Upper Back, Lats, Lower Back, Shoulders, Biceps, Triceps,
 *   Forearms, Abs (alias: Core), Quads, Hamstrings, Glutes, Calves, Hips
 *
 * Roles per region: primary (full colour, outlined, numbered),
 * synergist (softened colour, numbered), context (muted, listed only).
 *
 * Usage:
 *   el.innerHTML = muscleFocus('Upper Back');
 *   muscleFocus.groups  -> array of canonical group names
 *   muscleFocus.has(label) -> boolean
 */
(function (root) {
  'use strict';

  var W = 240, H = 200;
  var INK = '#0b0f14';
  var DEEP = '#1e293b';
  var SOFT = '#94a3b8';
  var uid = 0;

  /* ---------------------------------------------------------------- */
  /* helpers                                                          */
  /* ---------------------------------------------------------------- */

  function R(key, sci, color, pts, solo) {
    return { key: key, sci: sci, c: color, p: pts, solo: !!solo };
  }

  function hs(x, y, s) {
    var h = Math.sin(x * 12.9898 + y * 78.233 + s * 37.719) * 43758.5453;
    return h - Math.floor(h);
  }

  function rgb(hex) {
    var h = hex.replace('#', '');
    return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)];
  }

  function mix(a, b, t) {
    var A = rgb(a), B = rgb(b);
    var o = [0, 1, 2].map(function (i) { return Math.round(A[i] + (B[i] - A[i]) * t); });
    return 'rgb(' + o.join(',') + ')';
  }

  function mixHex(a, b, t) {
    var A = rgb(a), B = rgb(b);
    return '#' + [0, 1, 2].map(function (i) {
      var v = Math.round(A[i] + (B[i] - A[i]) * t).toString(16);
      return v.length < 2 ? '0' + v : v;
    }).join('');
  }

  function f(n) { return Math.round(n * 10) / 10; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function centroid(p) {
    var x = 0, y = 0;
    for (var i = 0; i < p.length; i++) { x += p[i][0]; y += p[i][1]; }
    return [x / p.length, y / p.length];
  }

  function area(p) {
    var a = 0;
    for (var i = 0; i < p.length; i++) {
      var q = p[i], r = p[(i + 1) % p.length];
      a += q[0] * r[1] - r[0] * q[1];
    }
    return Math.abs(a) / 2;
  }

  function ptsStr(p) {
    return p.map(function (q) { return f(q[0]) + ',' + f(q[1]); }).join(' ');
  }

  /* Midpoint of an edge. Boundary edges stay straight so muscle outlines
     hold; interior edges get a deterministic jitter keyed on the midpoint,
     so neighbouring facets that share an edge always agree (no cracks). */
  function mid(a, b, boundary) {
    var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (boundary) return m;
    var j = Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])) * 0.12;
    return [m[0] + (hs(m[0], m[1], 1) - 0.5) * 2 * j, m[1] + (hs(m[0], m[1], 2) - 0.5) * 2 * j];
  }

  function sub(A, B, C, eAB, eBC, eCA, d, out) {
    if (d <= 0) { out.push([A, B, C]); return; }
    var ab = mid(A, B, eAB), bc = mid(B, C, eBC), ca = mid(C, A, eCA);
    sub(A, ab, ca, eAB, false, eCA, d - 1, out);
    sub(ab, B, bc, eAB, eBC, false, d - 1, out);
    sub(ca, bc, C, false, eBC, eCA, d - 1, out);
    sub(ab, bc, ca, false, false, false, d - 1, out);
  }

  /* Low-poly facets: fan from the centroid, then subdivide (twice for
     larger muscles) for a dense, faceted, fibrous look. */
  function facets(p) {
    var c = centroid(p), out = [];
    var d = area(p) > 700 ? 2 : 1;
    for (var i = 0; i < p.length; i++) {
      sub(c, p[i], p[(i + 1) % p.length], false, true, false, d, out);
    }
    return { c: c, t: out };
  }

  /* ---------------------------------------------------------------- */
  /* anatomy data  (viewBox 240 x 200, midline x = 120)                */
  /* bilateral groups draw the left half; the right half is mirrored  */
  /* ---------------------------------------------------------------- */

  var CTX = '#64748b';

  var BACK = [
    R('Upper trapezius', 'Trapezius, pars descendens', '#5eead4',
      [[119, 30], [119, 50], [104, 56], [84, 60], [100, 47], [112, 36]]),
    R('Middle trapezius', 'Trapezius, pars transversa', '#2dd4bf',
      [[119, 51], [119, 67], [106, 66], [87, 61], [104, 57]]),
    R('Rhomboids', 'Rhomboideus major & minor', '#a78bfa',
      [[119, 69], [119, 86], [110, 89], [104, 74], [106, 67]]),
    R('Lower trapezius', 'Trapezius, pars ascendens', '#14b8a6',
      [[119, 88], [119, 103], [114, 99], [111, 91]]),
    R('Rear deltoid', 'Deltoideus, pars spinalis', '#f0abfc',
      [[83, 61], [70, 58], [60, 66], [62, 78], [72, 74], [81, 67]]),
    R('Infraspinatus', 'Infraspinatus', '#c084fc',
      [[103, 75], [108, 88], [98, 95], [86, 90], [83, 72], [92, 66]]),
    R('Teres major', 'Teres major', '#93c5fd',
      [[86, 91], [98, 96], [92, 104], [80, 100], [76, 92]]),
    R('Latissimus dorsi', 'Latissimus dorsi', '#60a5fa',
      [[116, 105], [112, 120], [110, 148], [92, 150], [80, 132], [74, 110], [76, 95], [80, 101], [92, 105], [108, 107]]),
    R('Erector spinae', 'Iliocostalis, longissimus, spinalis', '#34d399',
      [[119, 106], [119, 172], [111, 172], [111, 149], [113, 121], [117, 106]]),
    R('External oblique', 'Obliquus externus abdominis', CTX,
      [[92, 151], [110, 150], [110, 172], [96, 170], [86, 158]])
  ];

  var G = {
    chest: {
      title: 'Chest', view: 'ANTERIOR VIEW / THORAX', mirror: true,
      roles: { 'Clavicular head': 'p', 'Sternocostal head': 'p', 'Serratus anterior': 's' },
      regions: [
        R('Clavicular head', 'Pectoralis major, pars clavicularis', '#67e8f9',
          [[119, 52], [119, 64], [96, 70], [74, 72], [66, 64], [80, 56], [100, 52]]),
        R('Sternocostal head', 'Pectoralis major, pars sternocostalis', '#818cf8',
          [[119, 66], [119, 104], [108, 112], [88, 112], [72, 104], [64, 90], [66, 78], [74, 74], [96, 72]]),
        R('Serratus anterior', 'Serratus anterior', '#38bdf8',
          [[66, 100], [76, 108], [80, 122], [70, 124], [62, 112]]),
        R('Anterior deltoid', 'Deltoideus, pars clavicularis', CTX,
          [[65, 65], [73, 73], [65, 78], [63, 90], [54, 86], [50, 70], [58, 60]]),
        R('Rectus abdominis', 'Rectus abdominis', '#475569',
          [[119, 115], [119, 150], [102, 150], [100, 118]])
      ]
    },

    upperback: {
      title: 'Upper Back', view: 'POSTERIOR VIEW / UPPER BACK', mirror: true,
      roles: {
        'Upper trapezius': 'p', 'Middle trapezius': 'p', 'Rhomboids': 'p', 'Lower trapezius': 'p',
        'Rear deltoid': 's', 'Infraspinatus': 's', 'Teres major': 's'
      },
      regions: BACK
    },

    lats: {
      title: 'Lats', view: 'POSTERIOR VIEW / LATISSIMUS', mirror: true,
      roles: { 'Latissimus dorsi': 'p', 'Teres major': 's', 'Lower trapezius': 's', 'Rhomboids': 's' },
      regions: BACK
    },

    lowerback: {
      title: 'Lower Back', view: 'POSTERIOR VIEW / LUMBAR', mirror: true,
      roles: { 'Erector spinae': 'p', 'External oblique': 's' },
      regions: BACK
    },

    shoulders: {
      title: 'Shoulders', view: 'ANTEROLATERAL VIEW / R SHOULDER', mirror: false,
      roles: { 'Anterior deltoid': 'p', 'Lateral deltoid': 'p', 'Posterior deltoid': 'p', 'Upper trapezius': 's' },
      regions: [
        R('Upper trapezius', 'Trapezius, pars descendens', '#5eead4',
          [[60, 40], [130, 30], [148, 47], [100, 60]]),
        R('Lateral deltoid', 'Deltoideus, pars acromialis', '#818cf8',
          [[121, 55], [150, 49], [171, 62], [175, 92], [164, 118], [151, 96], [137, 70]]),
        R('Anterior deltoid', 'Deltoideus, pars clavicularis', '#22d3ee',
          [[101, 63], [119, 56], [135, 71], [149, 97], [161, 123], [148, 127], [126, 104], [105, 82]]),
        R('Posterior deltoid', 'Deltoideus, pars spinalis', '#c084fc',
          [[152, 47], [176, 45], [192, 66], [190, 95], [177, 91], [173, 61]]),
        R('Clavicular pec', 'Pectoralis major, pars clavicularis', CTX,
          [[60, 72], [99, 64], [103, 83], [124, 105], [100, 116], [62, 100]]),
        R('Biceps brachii', 'Biceps brachii', CTX,
          [[149, 129], [162, 125], [174, 180], [150, 186]]),
        R('Triceps brachii', 'Triceps brachii', '#475569',
          [[177, 93], [190, 97], [196, 170], [176, 180], [165, 121]])
      ]
    },

    biceps: {
      title: 'Biceps', view: 'ANTERIOR VIEW / R UPPER ARM', mirror: false,
      roles: { 'Long head': 'p', 'Short head': 'p', 'Brachialis': 's' },
      regions: [
        R('Long head', 'Biceps brachii, caput longum', '#22d3ee',
          [[124, 31], [140, 41], [146, 90], [140, 139], [127, 157], [121, 120], [123, 70]]),
        R('Short head', 'Biceps brachii, caput breve', '#818cf8',
          [[104, 37], [121, 35], [121, 70], [119, 120], [123, 158], [110, 150], [98, 110], [98, 60]]),
        R('Brachialis', 'Brachialis', '#a78bfa',
          [[142, 140], [151, 110], [156, 150], [141, 172], [129, 159]]),
        R('Brachialis', 'Brachialis', '#a78bfa',
          [[96, 113], [108, 152], [104, 166], [92, 140]]),
        R('Anterior deltoid', 'Deltoideus', CTX,
          [[96, 14], [150, 14], [147, 39], [124, 29], [104, 35], [94, 44]]),
        R('Brachioradialis', 'Brachioradialis', '#475569',
          [[151, 152], [160, 176], [146, 196], [136, 190], [142, 174]])
      ]
    },

    triceps: {
      title: 'Triceps', view: 'POSTERIOR VIEW / R UPPER ARM', mirror: false,
      roles: { 'Lateral head': 'p', 'Long head': 'p', 'Medial head': 'p', 'Anconeus': 's' },
      regions: [
        R('Lateral head', 'Triceps brachii, caput laterale', '#38bdf8',
          [[131, 41], [152, 53], [154, 100], [142, 127], [131, 110], [127, 70]]),
        R('Long head', 'Triceps brachii, caput longum', '#6366f1',
          [[100, 41], [129, 41], [125, 70], [129, 110], [120, 127], [104, 119], [96, 80]]),
        R('Medial head', 'Triceps brachii, caput mediale', '#a5b4fc',
          [[104, 121], [120, 129], [142, 129], [140, 151], [122, 159], [106, 146]]),
        R('Triceps tendon', 'Tendo m. tricipitis', '#cbd5e1',
          [[122, 161], [140, 153], [136, 176], [124, 178]]),
        R('Anconeus', 'Anconeus', '#c4b5fd',
          [[138, 177], [152, 166], [150, 186]]),
        R('Posterior deltoid', 'Deltoideus, pars spinalis', CTX,
          [[96, 14], [156, 16], [152, 51], [130, 39], [100, 39]])
      ]
    },

    forearms: {
      title: 'Forearms', view: 'ANTERIOR VIEW / R FOREARM', mirror: false,
      roles: {
        'Brachioradialis': 'p', 'Flexor carpi radialis': 'p', 'Flexor digitorum superficialis': 'p',
        'Flexor carpi ulnaris': 'p', 'Wrist extensors': 's'
      },
      regions: [
        R('Brachioradialis', 'Brachioradialis', '#2dd4bf',
          [[127, 21], [146, 25], [150, 70], [141, 119], [131, 110], [129, 60]]),
        R('Flexor carpi radialis', 'Flexor carpi radialis', '#22d3ee',
          [[111, 25], [125, 23], [127, 60], [129, 111], [124, 149], [115, 120], [109, 60]]),
        R('Flexor digitorum superficialis', 'Flexor digitorum superficialis', '#818cf8',
          [[95, 31], [109, 25], [107, 60], [113, 121], [118, 158], [103, 149], [93, 90]]),
        R('Flexor carpi ulnaris', 'Flexor carpi ulnaris', '#a78bfa',
          [[80, 37], [93, 31], [91, 90], [101, 150], [95, 159], [82, 110]]),
        R('Wrist extensors', 'Extensor carpi radialis longus & brevis', '#5eead4',
          [[148, 25], [162, 36], [158, 100], [147, 139], [142, 120], [151, 70]]),
        R('Flexor retinaculum', 'Retinaculum musculorum flexorum', CTX,
          [[97, 162], [145, 142], [142, 180], [100, 184]])
      ]
    },

    abs: {
      title: 'Abs', view: 'ANTERIOR VIEW / ABDOMEN', mirror: true,
      roles: { 'Rectus abdominis': 'p', 'External oblique': 'p', 'Serratus anterior': 's' },
      regions: [
        R('Rectus abdominis', 'Rectus abdominis', '#67e8f9',
          [[119, 46], [119, 72], [100, 74], [98, 52]]),
        R('Rectus abdominis', 'Rectus abdominis', '#67e8f9',
          [[119, 76], [119, 100], [100, 102], [100, 78]]),
        R('Rectus abdominis', 'Rectus abdominis', '#67e8f9',
          [[119, 104], [119, 128], [101, 130], [100, 106]]),
        R('Rectus abdominis', 'Rectus abdominis', '#67e8f9',
          [[119, 132], [119, 176], [108, 174], [101, 134]]),
        R('External oblique', 'Obliquus externus abdominis', '#818cf8',
          [[95, 50], [97, 140], [104, 174], [86, 168], [72, 140], [70, 96], [76, 60]]),
        R('Serratus anterior', 'Serratus anterior', '#38bdf8',
          [[75, 50], [74, 60], [68, 96], [61, 90], [63, 56]])
      ]
    },

    quads: {
      title: 'Quads', view: 'ANTERIOR VIEW / R THIGH', mirror: false,
      roles: { 'Rectus femoris': 'p', 'Vastus lateralis': 'p', 'Vastus medialis': 'p', 'Adductors': 's' },
      regions: [
        R('Rectus femoris', 'Rectus femoris', '#22d3ee',
          [[112, 30], [131, 30], [135, 90], [129, 150], [120, 159], [111, 140], [108, 80]]),
        R('Vastus lateralis', 'Vastus lateralis', '#6366f1',
          [[133, 30], [152, 40], [160, 100], [152, 150], [136, 170], [131, 151], [137, 90]]),
        R('Vastus medialis', 'Vastus medialis', '#a78bfa',
          [[107, 101], [109, 141], [119, 161], [118, 176], [98, 172], [92, 148], [98, 121]]),
        R('Adductors', 'Adductor longus & magnus', '#5eead4',
          [[84, 30], [110, 30], [106, 80], [97, 118], [92, 100], [84, 60]]),
        R('Tensor fasciae latae', 'Tensor fasciae latae', CTX,
          [[153, 22], [166, 30], [162, 70], [154, 39]]),
        R('Patella', 'Patella', '#cbd5e1',
          [[119, 178], [137, 172], [140, 190], [122, 196]])
      ]
    },

    hamstrings: {
      title: 'Hamstrings', view: 'POSTERIOR VIEW / R THIGH', mirror: false,
      roles: {
        'Biceps femoris (long)': 'p', 'Semitendinosus': 'p', 'Semimembranosus': 'p', 'Biceps femoris (short)': 'p'
      },
      regions: [
        R('Biceps femoris (long)', 'Biceps femoris, caput longum', '#38bdf8',
          [[125, 31], [146, 35], [150, 90], [146, 139], [137, 159], [129, 120], [127, 70]]),
        R('Semitendinosus', 'Semitendinosus', '#818cf8',
          [[104, 33], [123, 31], [125, 70], [127, 120], [121, 149], [110, 130], [102, 80]]),
        R('Semimembranosus', 'Semimembranosus', '#c084fc',
          [[96, 72], [101, 82], [109, 131], [120, 151], [112, 170], [96, 150], [92, 110]]),
        R('Biceps femoris (short)', 'Biceps femoris, caput breve', '#67e8f9',
          [[148, 140], [152, 92], [157, 120], [153, 160], [139, 161]]),
        R('Gluteus maximus', 'Gluteus maximus', CTX,
          [[94, 6], [150, 8], [150, 33], [124, 29], [104, 31]]),
        R('Gastrocnemius', 'Gastrocnemius', '#475569',
          [[108, 175], [150, 171], [154, 198], [104, 198]])
      ]
    },

    glutes: {
      title: 'Glutes', view: 'POSTERIOR VIEW / PELVIS', mirror: true,
      roles: { 'Gluteus maximus': 'p', 'Gluteus medius': 'p', 'Tensor fasciae latae': 's' },
      regions: [
        R('Gluteus maximus', 'Gluteus maximus', '#818cf8',
          [[118, 71], [116, 120], [104, 150], [82, 152], [70, 130], [72, 97], [90, 73]]),
        R('Gluteus medius', 'Gluteus medius', '#22d3ee',
          [[118, 53], [118, 69], [90, 71], [72, 95], [64, 78], [76, 52], [100, 45]]),
        R('Tensor fasciae latae', 'Tensor fasciae latae', '#a78bfa',
          [[63, 80], [71, 97], [69, 129], [59, 110]]),
        R('Sacrum / lumbar fascia', 'Fascia thoracolumbalis', CTX,
          [[119, 30], [119, 51], [101, 43]]),
        R('Hamstrings', 'Ischiocrural group', '#475569',
          [[82, 154], [104, 152], [108, 190], [80, 190]])
      ]
    },

    calves: {
      title: 'Calves', view: 'POSTERIOR VIEW / R LOWER LEG', mirror: false,
      roles: { 'Gastrocnemius (medial)': 'p', 'Gastrocnemius (lateral)': 'p', 'Soleus': 'p' },
      regions: [
        R('Gastrocnemius (medial)', 'Gastrocnemius, caput mediale', '#22d3ee',
          [[104, 31], [119, 27], [121, 60], [119, 110], [110, 119], [98, 96], [98, 56]]),
        R('Gastrocnemius (lateral)', 'Gastrocnemius, caput laterale', '#818cf8',
          [[121, 27], [140, 33], [144, 60], [138, 95], [128, 107], [123, 60]]),
        R('Soleus', 'Soleus', '#a78bfa',
          [[96, 101], [110, 121], [128, 109], [138, 97], [146, 110], [138, 150], [124, 159], [102, 150], [92, 120]]),
        R('Achilles tendon', 'Tendo calcaneus', '#cbd5e1',
          [[114, 157], [128, 159], [126, 196], [116, 196]]),
        R('Popliteal fossa', 'Fossa poplitea', CTX,
          [[104, 8], [140, 10], [140, 31], [120, 25], [104, 29]])
      ]
    },

    hips: {
      title: 'Hips', view: 'ANTERIOR VIEW / PELVIS & HIP', mirror: true,
      roles: {
        'Iliopsoas': 'p', 'Adductors': 'p', 'Tensor fasciae latae': 's',
        'Gluteus medius': 's', 'Rectus femoris': 's'
      },
      regions: [
        R('Iliopsoas', 'Iliacus & psoas major', '#22d3ee',
          [[110, 40], [116, 70], [112, 110], [100, 120], [94, 90], [98, 55]]),
        R('Adductors', 'Adductor longus, brevis & pectineus', '#818cf8',
          [[112, 112], [118, 120], [118, 150], [104, 180], [96, 150], [100, 122]]),
        R('Tensor fasciae latae', 'Tensor fasciae latae', '#a78bfa',
          [[72, 60], [84, 58], [86, 100], [76, 110], [68, 85]]),
        R('Gluteus medius', 'Gluteus medius, anterior fibres', '#5eead4',
          [[70, 40], [96, 40], [98, 55], [84, 58], [72, 60]]),
        R('Rectus femoris', 'Rectus femoris', '#38bdf8',
          [[86, 100], [100, 122], [96, 150], [90, 180], [78, 160], [76, 110]])
      ]
    }
  };

  var ALIAS = {
    chest: 'chest', pecs: 'chest', pec: 'chest', pectorals: 'chest', pectoralis: 'chest',
    upperback: 'upperback', back: 'upperback', traps: 'upperback', trapezius: 'upperback',
    rhomboids: 'upperback', midback: 'upperback', upperbackandtraps: 'upperback',
    lats: 'lats', lat: 'lats', latissimus: 'lats', latissimusdorsi: 'lats',
    lowerback: 'lowerback', erectors: 'lowerback', erectorspinae: 'lowerback', lumbar: 'lowerback',
    shoulders: 'shoulders', shoulder: 'shoulders', delts: 'shoulders', deltoids: 'shoulders', deltoid: 'shoulders',
    biceps: 'biceps', bicep: 'biceps',
    triceps: 'triceps', tricep: 'triceps',
    forearms: 'forearms', forearm: 'forearms', grip: 'forearms',
    abs: 'abs', core: 'abs', abdominals: 'abs', obliques: 'abs',
    quads: 'quads', quadriceps: 'quads', quad: 'quads',
    hamstrings: 'hamstrings', hamstring: 'hamstrings', hams: 'hamstrings',
    glutes: 'glutes', glute: 'glutes', gluteals: 'glutes',
    calves: 'calves', calf: 'calves',
    hips: 'hips', hip: 'hips', hipflexors: 'hips', hipflexor: 'hips',
    iliopsoas: 'hips', psoas: 'hips', adductors: 'hips', adductor: 'hips'
  };

  function resolve(label) {
    var s = String(label == null ? '' : label).toLowerCase().replace(/[^a-z]/g, '');
    return ALIAS[s] || null;
  }

  /* ---------------------------------------------------------------- */
  /* styles (scoped by .mf- prefix)                                   */
  /* ---------------------------------------------------------------- */

  var CSS = '' +
    '.mf{color:#e5e7eb;display:flex;flex-wrap:wrap;gap:14px 18px;align-items:flex-start;font:inherit;line-height:1.35}' +
    '.mf-head{flex:1 1 100%;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px}' +
    '.mf-head b{font-size:1.05em;font-weight:650;letter-spacing:.01em}' +
    '.mf-head span{font-size:.72em;letter-spacing:.14em;color:' + SOFT + '}' +
    '.mf-fig{flex:1 1 280px;min-width:0;margin:0}' +
    '.mf-svg{display:block;width:100%;height:auto;max-height:70vh;overflow:visible}' +
    '.mf-key{flex:1 1 200px;min-width:0;list-style:none;margin:0;padding:0;display:grid;gap:8px}' +
    '.mf-key li{display:grid;grid-template-columns:20px 14px 1fr;gap:8px;align-items:start;' +
      'animation:mf-fade .4s ease-out calc(1.5s + var(--i) * 60ms) both}' +
    '.mf-num{font-size:.75em;font-variant-numeric:tabular-nums;color:' + SOFT + ';padding-top:1px;text-align:right}' +
    '.mf-sw{width:14px;height:13px;margin-top:2px;clip-path:polygon(50% 0,100% 100%,0 100%)}' +
    '.mf-nm{display:block;font-size:.92em;overflow-wrap:anywhere}' +
    '.mf-sci{display:block;font-size:.74em;font-style:italic;color:' + SOFT + ';overflow-wrap:anywhere}' +
    '.mf-role{display:inline-block;margin-left:6px;font-size:.66em;font-style:normal;letter-spacing:.1em;' +
      'text-transform:uppercase;color:' + SOFT + '}' +
    '.mf-ctx{grid-template-columns:20px 1fr !important;font-size:.76em;color:' + SOFT + '}' +
    '.mf-t{transform-box:fill-box;transform-origin:center;' +
      'animation:mf-swarm 1.5s cubic-bezier(.22,.8,.24,1) var(--d) both}' +
    '@keyframes mf-swarm{' +
      '0%{opacity:0;transform:translate(var(--x0),var(--y0)) rotate(var(--r0)) scale(.25)}' +
      '45%{opacity:1;transform:translate(var(--x1),var(--y1)) rotate(var(--r1)) scale(.7)}' +
      '100%{opacity:1;transform:none}}' +
    '.mf-o{fill:none;stroke-width:.7;stroke-linejoin:round;stroke-dasharray:100;stroke-dashoffset:100;' +
      'animation:mf-draw 1s ease-out 1.55s forwards}' +
    '@keyframes mf-draw{to{stroke-dashoffset:0}}' +
    '.mf-m{animation:mf-fade .5s ease-out var(--d) both}' +
    '@keyframes mf-fade{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:none}}' +
    '.mf-scan{animation:mf-scan 1.2s ease-in-out 1.45s both;pointer-events:none}' +
    '@keyframes mf-scan{0%{opacity:0;transform:translateY(-20px)}20%{opacity:.9}80%{opacity:.6}' +
      '100%{opacity:0;transform:translateY(205px)}}' +
    '.mf-none{color:' + SOFT + ';font-size:.9em;padding:12px 0}' +
    '@media (prefers-reduced-motion:reduce){' +
      '.mf-t,.mf-m,.mf-key li{animation:none}' +
      '.mf-o{animation:none;stroke-dashoffset:0}' +
      '.mf-scan{display:none}}';

  /* ---------------------------------------------------------------- */
  /* render                                                           */
  /* ---------------------------------------------------------------- */

  var RANK = { c: 0, s: 1, p: 2 };
  var ROLE = { p: 'primary', s: 'synergist', c: 'context' };

  function muscleFocus(label) {
    var id = resolve(label);
    var g = id && G[id];
    if (!g) {
      return '<style>' + CSS + '</style><div class="mf-none" role="note">No detailed graphic for ' +
        esc(label) + ' yet.</div>';
    }

    var n = ++uid;
    var cx0 = W / 2, cy0 = H / 2;

    // expand regions (mirror bilateral halves), attach roles
    var list = [];
    g.regions.forEach(function (r, ri) {
      var role = g.roles[r.key] || 'c';
      list.push({ r: r, role: role, p: r.p, ri: ri });
      if (g.mirror && !r.solo) {
        list.push({
          r: r, role: role, ri: ri,
          p: r.p.map(function (q) { return [W - q[0], q[1]]; }).reverse()
        });
      }
    });
    list.sort(function (a, b) { return RANK[a.role] - RANK[b.role] || a.ri - b.ri; });

    // legend numbering: primary first, then synergist (unique keys)
    var num = {}, order = [], ctx = [];
    ['p', 's'].forEach(function (want) {
      g.regions.forEach(function (r) {
        var role = g.roles[r.key] || 'c';
        if (role === want && !(r.key in num)) { order.push(r); num[r.key] = order.length; }
      });
    });
    g.regions.forEach(function (r) {
      if (!g.roles[r.key] && ctx.indexOf(r.key) < 0) ctx.push(r.key);
    });

    var polys = [], outlines = [], marks = [], marked = {};

    list.forEach(function (item) {
      var r = item.r, role = item.role;
      var base = role === 'p' ? r.c : role === 's' ? mixHex(r.c, SOFT, 0.3) : mixHex(r.c, DEEP, 0.55);
      var fx = facets(item.p);
      var c = fx.c;
      var size = Math.sqrt(area(item.p)) || 1;
      var dLo = role === 'c' ? 0 : role === 's' ? 120 : 220;
      var dSpan = role === 'c' ? 260 : role === 's' ? 360 : 500;

      fx.t.forEach(function (t) {
        var gx = (t[0][0] + t[1][0] + t[2][0]) / 3;
        var gy = (t[0][1] + t[1][1] + t[2][1]) / 3;

        // faceted light from upper-left plus per-facet noise
        var vx = (gx - c[0]) / size, vy = (gy - c[1]) / size;
        var light = -(vx * 0.55 + vy * 0.8);
        var k = light * 0.32 + (hs(gx, gy, 7) - 0.5) * 0.24;
        var fill = k >= 0 ? mix(base, '#ffffff', Math.min(k, 0.45)) : mix(base, INK, Math.min(-k * 1.3, 0.6));
        var stroke = mix(base, '#ffffff', 0.25);

        // swarm path: scattered ring -> tighter orbit -> home
        var a0 = hs(gx, gy, 3) * Math.PI * 2;
        var rad0 = 130 + 40 * hs(gx, gy, 4);
        var a1 = a0 + 1.6;
        var rad1 = 40 + 45 * hs(gx, gy, 5);
        var x0 = cx0 + Math.cos(a0) * rad0 - gx, y0 = cy0 + Math.sin(a0) * rad0 - gy;
        var x1 = cx0 + Math.cos(a1) * rad1 - gx, y1 = cy0 + Math.sin(a1) * rad1 - gy;
        var r0 = (hs(gx, gy, 6) - 0.5) * 540, r1 = (hs(gx, gy, 8) - 0.5) * 180;
        var d = dLo + hs(gx, gy, 9) * dSpan;

        polys.push('<polygon class="mf-t" points="' + ptsStr(t) + '" fill="' + fill + '" stroke="' + stroke +
          '" stroke-width=".3" stroke-opacity="' + (role === 'c' ? '.25' : '.55') + '"' +
          (role === 'c' ? ' fill-opacity=".45"' : '') +
          ' style="--x0:' + f(x0) + 'px;--y0:' + f(y0) + 'px;--x1:' + f(x1) + 'px;--y1:' + f(y1) +
          'px;--r0:' + f(r0) + 'deg;--r1:' + f(r1) + 'deg;--d:' + Math.round(d) + 'ms"/>');
      });

      if (role === 'p') {
        outlines.push('<polygon class="mf-o" points="' + ptsStr(item.p) + '" stroke="' +
          mix(r.c, '#ffffff', 0.35) + '" pathLength="100" style="filter:drop-shadow(0 0 1.5px ' + r.c + ')"/>');
      }

      if (num[r.key] && !marked[r.key]) {
        marked[r.key] = true;
        var md = 1600 + num[r.key] * 70;
        marks.push('<g class="mf-m" style="--d:' + md + 'ms">' +
          '<circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="4.6" fill="' + INK + '" fill-opacity=".85" stroke="' +
          base + '" stroke-width=".8"/>' +
          '<text x="' + f(c[0]) + '" y="' + f(c[1] + 2.1) + '" text-anchor="middle" font-size="5.6" font-weight="700" fill="#f8fafc">' +
          num[r.key] + '</text></g>');
      }
    });

    var gid = 'mfg' + n, sid = 'mfs' + n;
    var aria = g.title + ' anatomy: ' + order.map(function (r) { return r.key; }).join(', ');

    var svg = '<svg class="mf-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(aria) +
      '" font-family="inherit">' +
      '<defs>' +
        '<pattern id="' + gid + '" width="10" height="10" patternUnits="userSpaceOnUse">' +
          '<circle cx="1" cy="1" r=".45" fill="#334155"/></pattern>' +
        '<linearGradient id="' + sid + '" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="#67e8f9" stop-opacity="0"/>' +
          '<stop offset=".5" stop-color="#67e8f9" stop-opacity=".22"/>' +
          '<stop offset="1" stop-color="#67e8f9" stop-opacity="0"/></linearGradient>' +
      '</defs>' +
      '<rect width="' + W + '" height="' + H + '" rx="6" fill="' + INK + '"/>' +
      '<rect width="' + W + '" height="' + H + '" rx="6" fill="url(#' + gid + ')"/>' +
      (g.mirror ? '<line x1="120" y1="8" x2="120" y2="194" stroke="#334155" stroke-width=".4" stroke-dasharray="2 2"/>' : '') +
      '<text x="8" y="12" font-size="5.4" letter-spacing=".9" fill="' + SOFT + '">' + esc(g.view) + '</text>' +
      '<g>' + polys.join('') + '</g>' +
      '<g>' + outlines.join('') + '</g>' +
      '<rect class="mf-scan" x="0" y="0" width="' + W + '" height="18" fill="url(#' + sid + ')"/>' +
      '<g>' + marks.join('') + '</g>' +
      '</svg>';

    var key = order.map(function (r, i) {
      var role = g.roles[r.key];
      var sw = role === 'p' ? r.c : mixHex(r.c, SOFT, 0.3);
      return '<li style="--i:' + i + '"><span class="mf-num">' + (i + 1) + '</span>' +
        '<span class="mf-sw" style="background:' + sw + '"></span>' +
        '<span><span class="mf-nm">' + esc(r.key) + '<span class="mf-role">' + ROLE[role] + '</span></span>' +
        '<span class="mf-sci">' + esc(r.sci) + '</span></span></li>';
    }).join('');
    if (ctx.length) {
      key += '<li class="mf-ctx" style="--i:' + order.length + '"><span></span><span>Context: ' +
        esc(ctx.join(' / ')) + '</span></li>';
    }

    return '<style>' + CSS + '</style>' +
      '<div class="mf" data-focus="' + id + '">' +
        '<div class="mf-head"><b>' + esc(g.title) + '</b><span>' + esc(g.view) + '</span></div>' +
        '<figure class="mf-fig">' + svg + '</figure>' +
        '<ol class="mf-key" aria-label="' + esc(g.title) + ' key">' + key + '</ol>' +
      '</div>';
  }

  muscleFocus.groups = ['Chest', 'Upper Back', 'Lats', 'Lower Back', 'Shoulders', 'Biceps', 'Triceps',
    'Forearms', 'Abs', 'Quads', 'Hamstrings', 'Glutes', 'Calves', 'Hips'];
  muscleFocus.has = function (label) { return !!resolve(label); };

  root.muscleFocus = muscleFocus;
  if (typeof module !== 'undefined' && module.exports) module.exports = muscleFocus;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : this);
