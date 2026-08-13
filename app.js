/* ============================================================
   Mural interactivo — Carlos Cortéz
   Vanilla-JS port of the Claude Design implementation.
   No frameworks, no CDN, no build step: it runs straight from
   the repository (including a GitHub Pages subdirectory).

   Content, hotspot numbering and hotspot coordinates are the
   approved originals — do not edit DATA / T without approval.
   ============================================================ */

(function () {
  'use strict';

  /* ------------------------------------------------ content data */

  var DATA = [
    { id:'1', x:5, y:36.65, es:'Los Potawatomi, habitantes originarios de Chicago', en:'Pottawatomi, original inhabitants of Chicago' },
    { id:'2', x:17.51, y:12.59, es:'Jean Pointe du Sable, el primer habitante no nativo de Chicago', en:'Jean Pointe du Sable, the first non-Native in Chicago' },
    { id:'3', x:9.22, y:39.29, es:'Los primeros asentamientos de colonos que se dirigieron hacia el oeste', en:'Early west-bound settlers' },
    { id:'4', x:7.64, y:57.96,
      es:'Chicago se convirtió en un centro ferroviario, lo que permitió el asentamiento de inmigrantes. Cada vagón representa distintas oleadas migratorias:',
      en:'Chicago became a railroad center, enabling immigrants to settle, each car representing various waves of immigration from 4a. Northern Europe, 4b. Southern and Eastern Europe, 4c. formerly enslaved Black people from the Southern USA.' },
    { id:'4a', parent:'4', x:13.04, y:40.75, es:'Europa del Norte', en:'Northern Europe' },
    { id:'4b', parent:'4', x:19.26, y:20.27, es:'Europa del Sur y del Este', en:'Southern and Eastern Europe' },
    { id:'4c', parent:'4', x:24.43, y:6.37, es:'Personas negras anteriormente esclavizadas provenientes del sur de Estados Unidos', en:'formerly enslaved Black people from the Southern USA.' },
    { id:'5', x:37.82, y:4.09, es:'La ciudad ferroviaria de Pullman', en:'Railroad Town of Pullman, 5A. Strike of 1894' },
    { id:'5a', parent:'5', x:37.74, y:12.88, es:'La huelga de 1894', en:'Strike of 1894' },
    { id:'6', x:36.85, y:27.2, es:'La policía dispara contra los trabajadores en huelga de McCormick', en:'Police fire on striking McCormick workers' },
    { id:'7', x:19.08, y:46.91, es:'August Spies se dirige a los huelguistas desde un vagón de tren', en:'August Spies addressing strikers from a boxcar' },
    { id:'8', x:59, y:15.37, es:'Una bomba, lanzada por un perpetrador desconocido, explota durante la manifestación de Haymarket y mata a trabajadores y policías', en:'Bomb by unknown perpetrator explodes at Haymarket rally killing workers and police.' },
    { id:'9', x:67.49, y:15.37, es:'Juicio de los organizadores de Haymarket, acusados de actividades que condujeron al atentado y la masacre.', en:'Trial of Haymarket organizers accused of their activities leading to the bombing and massacre.' },
    { id:'10', x:81.57, y:15.35, es:'Fueron ejecutados en la horca:', en:'Hanged were 10A. August Spies, 10B. Adolf Fischer, 10C. George Engel, 10D. Albert Parsons' },
    { id:'10a', parent:'10', x:76.66, y:5.99, es:'August Spies', en:'August Spies' },
    { id:'10b', parent:'10', x:79.1, y:5.8, es:'Adolf Fischer', en:'Adolf Fischer' },
    { id:'10c', parent:'10', x:81.31, y:5.97, es:'George Engel', en:'George Engel' },
    { id:'10d', parent:'10', x:83.43, y:5.93, es:'Albert Parsons', en:'Albert Parsons' },
    { id:'11', x:87.28, y:15.17, es:'Lucy Parsons, esposa de Albert Parsons, fue encarcelada. Era una oradora apasionada y las autoridades temían que reuniera una multitud para impedir las ejecuciones.', en:'Lucy Parsons, wife of Albert Parsons was held in jail, she was a fiery speaker, and it was feared she would gather a crowd to stop the executions.' },
    { id:'12', x:77.15, y:20.88,
      es:'Convención fundacional de los Industrial Workers of the World (IWW), presidida por:',
      esAfter:'Entre los asistentes se encontraban Daniel de Leon, Mother Jones, Pedro Coria, Eugene Victor Debs y Lucy Parsons, quien pronunció su discurso sobre la “toma del poder” durante la huelga',
      en:'The founding convention of the Industrial Workers of the World presided over by 12A. Big Bill Haywood, attended by, among others, Daniel de Leon, Mother Jones, Pedro Coria, Eugene Victor Debs, and Lucy Parsons, giving her “Take over” strike speech.' },
    { id:'12a', parent:'12', x:80.49, y:37.72, es:'Big Bill Haywood', en:'Big Bill Haywood' },
    { id:'13', x:82.17, y:56.58, es:'Treinta años después, los trabajadores automotrices de Flint, Michigan, organizaron la primera de muchas huelgas exitosas de ocupación (“sit-down strikes”), lo que llevó a la Corte Suprema de Estados Unidos a declarar ilegales este tipo de huelgas.', en:'30 years later, the auto workers in Flint, Michigan, staged the first of many successful “sit down” strikes prompting the US Supreme Court to declare sit down strikes “illegal”.' },
    { id:'14', x:65.36, y:39.51, es:'Alfredo y Augusta Ungerecht Cortéz, padres del muralista, visitan la sede original de los IWW en 1923. Como el muralista ya se encontraba en el vientre de su madre, esta fue su primera visita a Chicago.', en:'Alfredo y Augusta Ungerecht Cortéz, parents of the muralist, visiting the original IWW Headquarters in 1923, being already in the mother’s body, it was the muralist’s first visit to Chicago.' },
    { id:'15', x:57.57, y:53.76, es:'Jack Sheridan fue uno de los muchos oradores en espacios públicos de los Industrial Workers of the World (IWW).', en:'Jack Sheridan was one of many soapbox orators for the Industrial Workers of the World (IWW).' },
    { id:'16', x:93.34, y:35.77, es:'Una multitudinaria manifestación en contra de la guerra recorre Michigan Avenue', en:'Massive anti-war manifestation down Michigan Avenue.' },
    { id:'17', x:84.75, y:93.74, es:'Manifestación encabezada por el entonces congresista Harold Washington, antes de ser elegido alcalde.', en:'Manifestation led by then Congressman Harold Washington prior to his being elected Mayor.' },
    { id:'18', x:55.11, y:80.54, es:'Palabras del himno “Solidarity Forever”, de Ralph Chaplin.', en:'Words from Ralph Chaplin’s anthem Solidarity Forever.' }
  ];

  var T = {
    es:{ hint:'Desliza para explorar el mural', point:'Punto', close:'Cerrar', prev:'Anterior', next:'Siguiente', reset:'Ver mural completo', railLabel:'Mural completo', infoTitle:'Información', info:'Todas las descripciones fueron escritas por Carlos Cortéz ca. 1997. \n\nNota: Este mural incluye lenguaje histórico, incluido un término racial ofensivo, presentado como parte de la representación que hace el artista del activismo contra la guerra y por los derechos civiles. La frase es una cita de Muhammad Ali, quien utilizó estas palabras al explicar su negativa a ser reclutado por el ejército de Estados Unidos a mediados de la década de 1960.' },
    en:{ hint:'Swipe to explore the mural', point:'Point', close:'Close', prev:'Previous', next:'Next', reset:'View whole mural', railLabel:'Whole mural', infoTitle:'Info', info:'All descriptions written by Carlos Cortéz ca. 1997. \n\nPlease note: This mural includes historical language, including a racial slur, presented as part of the artist’s depiction of anti-war and civil rights activism. The phrase is a quotation from Muhammad Ali, who used these words when explaining his refusal to be drafted into the U.S. military in the mid-1960s.' }
  };

  /* Experience settings (the design-time props of the original). */
  var PROPS = {
    initialLang: 'EN',      // 'EN' | 'ES'
    zoomLevel: 2.2,         // hotspot zoom factor
    showVisited: false,     // dim already-visited hotspots
    accent: '#E6B45A'
  };

  var MURAL_AR = 5087 / 1862; // fallback aspect ratio of assets/mural.jpg

  var EASE = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

  /* ------------------------------------------------------- state */

  var state = {
    lang: PROPS.initialLang === 'ES' ? 'es' : 'en',
    selected: null,
    focus: null,
    visited: {},
    hint: true,
    zoomed: false,
    calib: false,
    copied: false,
    showInfo: false,
    pos: DATA.reduce(function (a, h) { a[h.id] = { x: h.x, y: h.y }; return a; }, {})
  };

  var view = { baseW: 1000, zoom: 1, layoutZ: 1, s: 1, ty: 0, visSl: 0, raf: 0, stageW: 0, stageH: 0 };
  var tapCount = 0, tapAt = 0, dragging = false, hintTimer = 0;

  /* --------------------------------------------------------- refs */

  var el = {};
  ['stage', 'vp', 'sizer', 'track', 'mural', 'fadeRight', 'scrim', 'hint', 'hintText',
   'panel', 'tPoint', 'panelNum', 'btnClose', 'panelBody', 'panelText', 'panelSubs',
   'panelAfter', 'btnPrev', 'btnNext', 'langGroup', 'btnEs', 'btnEn', 'rail', 'thumb',
   'ticks', 'tRail', 'progress', 'btnReset', 'btnInfo', 'infoModal', 'infoCard',
   'tInfoTitle', 'infoText', 'btnInfoClose', 'calibPanel', 'calibJson', 'btnCopyCalib',
   'btnCalibOff'].forEach(function (id) { el[id] = document.getElementById(id); });

  var markerNodes = {};   // id -> { btn, halo, num, dot }
  var tickNodes = {};     // id -> span
  var subsKey = '';

  /* ------------------------------------------------ static build */

  function buildMarkers() {
    var frag = document.createDocumentFragment();
    DATA.forEach(function (h, i) {
      var sub = !!h.parent;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mk';
      btn.dataset.id = h.id;
      btn.style.width = sub ? '54px' : '70px';
      btn.style.height = sub ? '54px' : '70px';

      var halo = document.createElement('span');
      halo.className = 'mk-halo';
      halo.style.width = sub ? '34px' : '46px';
      halo.style.height = sub ? '34px' : '46px';
      halo.style.animationDelay = (i * 0.42).toFixed(2) + 's';

      var num = document.createElement('span');
      num.className = 'mk-num';
      num.style.width = sub ? '34px' : '46px';
      num.style.height = sub ? '34px' : '46px';
      num.style.fontSize = sub ? '13px' : '18px';
      num.textContent = h.id;

      var dot = document.createElement('span');
      dot.className = 'mk-dot';
      dot.style.bottom = sub ? '4px' : '8px';

      btn.appendChild(halo);
      btn.appendChild(num);
      btn.appendChild(dot);
      frag.appendChild(btn);
      markerNodes[h.id] = { btn: btn, halo: halo, num: num, dot: dot, sub: sub };

      btn.addEventListener('click', onMarker);
      btn.addEventListener('pointerdown', onMarkerDown);
    });
    el.track.appendChild(frag);
  }

  function buildTicks() {
    var frag = document.createDocumentFragment();
    mains().forEach(function (h) {
      var s = document.createElement('span');
      s.className = 'tick';
      frag.appendChild(s);
      tickNodes[h.id] = s;
    });
    el.ticks.appendChild(frag);
  }

  function mains() { return DATA.filter(function (d) { return !d.parent; }); }

  /* ------------------------------------------------------ render */

  function panelW() {
    var w = el.stage.clientWidth || 1366;
    return Math.max(360, Math.min(460, w * 0.34));
  }

  function render() {
    var s = state, lang = s.lang, t = T[lang];
    var accent = PROPS.accent || '#E6B45A';
    var showVisited = PROPS.showVisited !== false;
    var open = !!s.selected;

    /* markers */
    DATA.forEach(function (h) {
      var n = markerNodes[h.id];
      var sub = n.sub;
      var p = s.pos[h.id] || { x: h.x, y: h.y };
      var isSel = s.focus === h.id || (!sub && s.selected === h.id && !s.focus);
      var inSel = open && (s.selected === (h.parent || h.id));
      var vis = showVisited && s.visited[h.id] && !isSel;

      n.btn.style.left = p.x + '%';
      n.btn.style.top = p.y + '%';
      n.btn.style.zIndex = isSel ? 34 : inSel ? 26 : sub ? 18 : 20;
      n.btn.setAttribute('aria-label', (lang === 'es' ? 'Punto ' : 'Point ') + h.id);

      n.num.style.background = isSel ? '#F4EFE5' : vis ? 'rgba(20,18,16,.48)' : 'rgba(20,18,16,.62)';
      n.num.style.color = isSel ? '#191612' : vis ? 'rgba(240,234,222,.74)' : '#F0EADE';
      n.num.style.border = '1px solid ' + (isSel ? 'rgba(255,255,255,.9)' : vis ? 'rgba(240,234,222,.26)' : 'rgba(240,234,222,.5)');
      n.num.style.boxShadow = isSel
        ? '0 0 0 2px ' + accent + ', 0 10px 26px rgba(0,0,0,.55)'
        : '0 2px 14px rgba(0,0,0,.42), inset 0 1px 0 rgba(255,255,255,.14)';
      n.halo.style.opacity = (isSel || s.visited[h.id] || sub) ? 0 : 1;
      n.dot.style.opacity = vis ? 1 : 0;
    });

    /* rail ticks */
    mains().forEach(function (h) {
      var on = s.selected === h.id, v = s.visited[h.id];
      var node = tickNodes[h.id];
      node.style.left = (s.pos[h.id] ? s.pos[h.id].x : h.x) + '%';
      node.style.width = on ? '7px' : '3px';
      node.style.height = on ? '7px' : v ? '10px' : '14px';
      node.style.background = on ? accent : v ? 'rgba(240,234,222,.7)' : 'rgba(240,234,222,.34)';
    });

    var list = mains();
    var sel = DATA.find(function (d) { return d.id === s.selected; });
    var idx = list.findIndex(function (m) { return m.id === s.selected; });
    var atFirst = idx <= 0;
    var atLast = idx < 0 || idx >= list.length - 1;

    /* panel */
    el.panel.style.width = panelW() + 'px';
    el.panel.style.transform = 'translateX(' + (open ? '0%' : '103%') + ')';
    el.panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    el.tPoint.textContent = t.point;
    el.panelNum.textContent = sel ? (s.focus && s.focus !== sel.id ? s.focus.toUpperCase() : sel.id) : '';
    el.panelText.textContent = sel ? sel[lang] : '';
    var after = sel ? (sel[lang + 'After'] || '') : '';
    el.panelAfter.textContent = after;
    el.panelAfter.hidden = !after;
    el.btnClose.setAttribute('aria-label', t.close);
    el.btnPrev.textContent = t.prev;
    el.btnNext.textContent = t.next;
    el.btnPrev.disabled = atFirst;
    el.btnNext.disabled = atLast;
    el.btnPrev.style.opacity = atFirst ? 0.32 : 1;
    el.btnNext.style.opacity = atLast ? 0.32 : 1;

    /* sub-hotspot list inside the panel */
    var subs = sel ? DATA.filter(function (d) { return d.parent === sel.id; }) : [];
    var key = (sel ? sel.id : '') + '|' + lang;
    if (key !== subsKey) {
      subsKey = key;
      el.panelSubs.textContent = '';
      subs.forEach(function (d) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'sub';
        b.dataset.id = d.id;
        var chip = document.createElement('span');
        chip.className = 'sub-chip';
        chip.textContent = d.id;
        var txt = document.createElement('span');
        txt.className = 'sub-text';
        txt.textContent = d[lang];
        b.appendChild(chip);
        b.appendChild(txt);
        b.addEventListener('click', onMarker);
        el.panelSubs.appendChild(b);
      });
    }
    Array.prototype.forEach.call(el.panelSubs.children, function (b) {
      var on = s.focus === b.dataset.id;
      b.style.background = on ? 'rgba(230,180,90,.12)' : 'rgba(240,234,222,.035)';
      b.style.border = '1px solid ' + (on ? 'rgba(230,180,90,.4)' : 'rgba(240,234,222,.1)');
      var chip = b.firstChild;
      chip.style.background = on ? accent : 'rgba(240,234,222,.08)';
      chip.style.color = on ? '#191612' : 'rgba(240,234,222,.82)';
      chip.style.border = '1px solid ' + (on ? 'transparent' : 'rgba(240,234,222,.18)');
    });

    /* stage chrome */
    el.hint.style.opacity = (s.hint && !open) ? 1 : 0;
    el.fadeRight.style.width = open ? '0px' : '56px';
    el.scrim.style.opacity = open ? 1 : 0;
    el.scrim.style.pointerEvents = open ? 'auto' : 'none';
    el.hintText.textContent = t.hint;

    /* bottom bar */
    el.btnEs.classList.toggle('is-on', lang === 'es');
    el.btnEn.classList.toggle('is-on', lang === 'en');
    el.tRail.textContent = t.railLabel;
    el.progress.textContent = Object.keys(s.visited).filter(function (k) { return !k.match(/[a-d]$/); }).length + ' / ' + list.length;
    el.btnReset.textContent = t.reset;
    el.btnReset.style.opacity = s.zoomed ? 1 : 0;
    el.btnReset.style.pointerEvents = s.zoomed ? 'auto' : 'none';
    el.btnInfo.setAttribute('aria-label', t.infoTitle);

    /* info dialog */
    el.tInfoTitle.textContent = t.infoTitle;
    el.infoText.textContent = t.info;
    if (s.showInfo && el.infoModal.hidden) {
      el.infoModal.hidden = false;
      restartAnimation(el.infoModal);
    } else if (!s.showInfo) {
      el.infoModal.hidden = true;
    }
    el.btnInfoClose.setAttribute('aria-label', t.close);

    /* calibration */
    if (s.calib && el.calibPanel.hidden) {
      el.calibPanel.hidden = false;
      restartAnimation(el.calibPanel);
    } else if (!s.calib) {
      el.calibPanel.hidden = true;
    }
    if (s.calib) {
      el.calibJson.value = JSON.stringify(DATA.map(function (d) {
        return { id: d.id, x: +(s.pos[d.id].x).toFixed(2), y: +(s.pos[d.id].y).toFixed(2) };
      }), null, 1);
      el.btnCopyCalib.textContent = s.copied ? 'Copiado ✓' : 'Copiar JSON';
    }
  }

  function restartAnimation(node) {
    node.style.animation = 'none';
    void node.offsetWidth;
    node.style.animation = '';
  }

  function setState(patch) {
    Object.keys(patch).forEach(function (k) { state[k] = patch[k]; });
    render();
  }

  /* -------------------------------------------- geometry / motion */

  function measure() {
    var img = el.mural;
    var ar = (img && img.naturalWidth) ? img.naturalWidth / img.naturalHeight : MURAL_AR;
    view.stageH = el.stage.clientHeight;
    view.stageW = el.stage.clientWidth;
    view.baseW = view.stageH * ar;
    if (view.raf) { cancelAnimationFrame(view.raf); view.raf = 0; promote(false, view.layoutZ); }
    /* Keep the current zoom, re-derive everything else from the new stage. */
    var totalH = view.stageH * view.zoom;
    var ty = Math.max(-(totalH - view.stageH), Math.min(0, view.ty));
    settle(view.zoom, ty, null);
    render();
  }

  /* ------------------------------------------------------- camera

     The mural is always *laid out* at some zoom (`layoutZ`): the <img> is
     a plain, tiled image at that size, so the browser rasterizes only the
     visible region and the mural stays sharp at every scale. On top of that
     the track carries a transform (`s`, `tx`, `ty`) used for animation.

     Two rules keep this reliable on iPadOS Safari and on Blink:

     1. The mural is never rasterized at a bigger size than the state it is
        animating towards. A camera move lays the mural out once, up front,
        at the larger of the two zooms and then only ever *shrinks* it with
        a transform. Growing a scaled bitmap mid-flight is what makes a
        mural this large drop out and paint black.
     2. During a move the native scroller is not touched. The scroller is
        parked at its final offset immediately and the horizontal travel is
        expressed as `tx`, so momentum scrolling is never fought.

     Hotspots live inside the track, positioned in percentages, so they are
     anchored to the mural at every scale by construction; `--iz` cancels
     the transform scale so their own size stays constant on screen. */

  function paint(layoutZ, s, tx, ty) {
    view.layoutZ = layoutZ;
    view.s = s;
    view.zoom = layoutZ * s;
    view.ty = ty;
    el.track.style.height = (view.stageH * layoutZ).toFixed(2) + 'px';
    el.track.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0)' +
      (s === 1 ? '' : ' scale(' + s.toFixed(5) + ')');
    el.track.style.setProperty('--iz', s === 1 ? '1' : (1 / s).toFixed(5));
    el.sizer.style.width = (view.baseW * layoutZ).toFixed(1) + 'px';
  }

  /* Resting state: layout carries the zoom, no transform scale. */
  function settle(z, ty, sl) {
    paint(z, 1, 0, ty);
    if (sl != null) el.vp.scrollLeft = sl;
    updateThumb();
  }

  function updateThumb(totalOpt, slOpt) {
    var vp = el.vp;
    var total = totalOpt != null ? totalOpt : view.baseW * view.zoom;
    var sl = slOpt != null ? slOpt : vp.scrollLeft;
    var frac = Math.min(1, vp.clientWidth / total);
    var left = total > vp.clientWidth ? sl / (total - vp.clientWidth) : 0;
    el.thumb.style.width = (frac * 100).toFixed(2) + '%';
    el.thumb.style.left = (Math.max(0, Math.min(1, left)) * (100 - frac * 100)).toFixed(2) + '%';
  }

  /* Layer promotion budget, in device pixels. A promoted layer is
     rasterized at its full layout size, so promote only while the mural
     fits what the GPU will actually back; above the budget the browser
     tiles the mural instead, which is both safe and sharp. */
  var RASTER_BUDGET = 24e6;

  function promote(on, layoutZ) {
    var dpr = window.devicePixelRatio || 1;
    var area = (view.baseW * layoutZ * dpr) * (view.stageH * layoutZ * dpr);
    el.track.style.willChange = (on && area <= RASTER_BUDGET) ? 'transform' : 'auto';
  }

  function stopAnimation() {
    if (!view.raf) return;
    cancelAnimationFrame(view.raf);
    view.raf = 0;
    promote(false, view.layoutZ);
    /* Reconcile: the scroller is parked at the target, the picture is not. */
    settle(view.zoom, view.ty, view.visSl);
  }

  function animate(z1, sl1, ty1, dur) {
    var vp = el.vp;
    if (view.raf) { cancelAnimationFrame(view.raf); view.raf = 0; }
    var z0 = view.zoom, sl0 = vp.scrollLeft, ty0 = view.ty;
    var zL = Math.max(z0, z1);

    paint(zL, z0 / zL, sl1 - sl0, ty0);
    vp.scrollLeft = sl1;
    view.visSl = sl0;
    promote(true, zL);

    var t0 = performance.now();
    var step = function (now) {
      var p = Math.min(1, (now - t0) / dur), e = EASE(p);
      var z = z0 + (z1 - z0) * e;
      var sl = sl0 + (sl1 - sl0) * e;
      view.visSl = sl;
      paint(zL, z / zL, sl1 - sl, ty0 + (ty1 - ty0) * e);
      updateThumb(view.baseW * z, sl);
      if (p < 1) {
        view.raf = requestAnimationFrame(step);
      } else {
        view.raf = 0;
        promote(false, z1);
        view.visSl = sl1;
        settle(z1, ty1, sl1);
      }
    };
    view.raf = requestAnimationFrame(step);
  }

  function focusOn(id, open) {
    var p = state.pos[id] || { x: 50, y: 50 };
    var z = open ? Math.max(1.1, Number(PROPS.zoomLevel) || 1.85) : 1;
    var total = view.baseW * z;
    var visW = open ? Math.max(240, view.stageW - panelW()) : view.stageW;
    var sl = (p.x / 100) * total - visW / 2;
    sl = Math.max(0, Math.min(total - view.stageW, sl));
    var totalH = view.stageH * z;
    var ty = open ? -((p.y / 100) * totalH - view.stageH / 2) : 0;
    ty = Math.max(-(totalH - view.stageH), Math.min(0, ty));
    animate(z, sl, ty, open ? 760 : 620);
  }

  /* ---------------------------------------------------- behaviour */

  function select(rawId) {
    var item = DATA.find(function (d) { return d.id === rawId; });
    if (!item) return;
    var parent = item.parent || item.id;
    var visited = Object.assign({}, state.visited);
    visited[parent] = true;
    visited[item.id] = true;
    setState({ selected: parent, focus: item.id, hint: false, zoomed: true, visited: visited });
    focusOn(item.id, true);
  }

  function close() {
    if (!state.selected) return;
    var back = state.focus || state.selected;
    setState({ selected: null, focus: null, zoomed: false });
    focusOn(back, false);
  }

  function step(dir) {
    var list = mains();
    var i = list.findIndex(function (m) { return m.id === state.selected; });
    var n = list[i + dir];
    if (n) select(n.id);
  }

  function onMarker(e) {
    if (dragging) { dragging = false; return; }
    select(e.currentTarget.dataset.id);
  }

  function onMarkerDown(e) {
    if (!state.calib) return;
    e.preventDefault();
    e.stopPropagation();
    var id = e.currentTarget.dataset.id, tr = el.track;
    var move = function (ev) {
      dragging = true;
      var r = tr.getBoundingClientRect();
      var x = Math.max(0, Math.min(100, ((ev.clientX - r.left) / r.width) * 100));
      var y = Math.max(0, Math.min(100, ((ev.clientY - r.top) / r.height) * 100));
      var pos = Object.assign({}, state.pos);
      pos[id] = { x: x, y: y };
      setState({ pos: pos, copied: false });
    };
    var up = function () {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      setTimeout(function () { dragging = false; }, 60);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  }

  /* ------------------------------------------------------- wiring */

  function init() {
    document.documentElement.classList.add('boot');

    buildMarkers();
    buildTicks();
    measure();

    el.scrim.addEventListener('click', close);
    el.btnClose.addEventListener('click', close);
    el.btnPrev.addEventListener('click', function () { step(-1); });
    el.btnNext.addEventListener('click', function () { step(1); });

    el.btnReset.addEventListener('click', function () {
      setState({ selected: null, focus: null, zoomed: false });
      animate(1, el.vp.scrollLeft / Math.max(1, view.zoom), 0, 620);
    });

    /* Language switch: state only — never reloads, never moves the mural
       and never drops the current hotspot selection. */
    [el.btnEs, el.btnEn].forEach(function (b) {
      b.addEventListener('click', function (e) {
        setState({ lang: e.currentTarget.dataset.lang });
      });
    });

    /* Hidden curator gesture: five quick taps on the language pill. */
    el.langGroup.addEventListener('pointerdown', function () {
      var now = Date.now();
      tapCount = (now - tapAt < 600) ? tapCount + 1 : 1;
      tapAt = now;
      if (tapCount >= 5) { tapCount = 0; setState({ calib: !state.calib }); }
    });

    el.rail.addEventListener('pointerdown', function (e) {
      var r = el.rail.getBoundingClientRect();
      var f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      var total = view.baseW * view.zoom;
      animate(view.zoom, Math.max(0, Math.min(total - el.vp.clientWidth, f * total - el.vp.clientWidth / 2)), view.ty, 420);
    });

    el.btnInfo.addEventListener('click', function () { setState({ showInfo: !state.showInfo }); });
    el.btnInfoClose.addEventListener('click', function () { setState({ showInfo: false }); });
    el.infoModal.addEventListener('click', function () { setState({ showInfo: false }); });
    el.infoCard.addEventListener('click', function (e) { e.stopPropagation(); });

    el.btnCalibOff.addEventListener('click', function () { setState({ calib: false }); });
    el.btnCopyCalib.addEventListener('click', function () {
      var txt = JSON.stringify(DATA.map(function (d) {
        return { id: d.id, x: +(state.pos[d.id].x).toFixed(2), y: +(state.pos[d.id].y).toFixed(2) };
      }));
      if (navigator.clipboard) navigator.clipboard.writeText(txt);
      setState({ copied: true });
    });

    el.vp.addEventListener('scroll', function () {
      updateThumb();
      if (state.hint) setState({ hint: false });
    }, { passive: true });

    /* A finger on the mural cancels any running camera move. */
    el.vp.addEventListener('touchstart', stopAnimation, { passive: true });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'c' || e.key === 'C') setState({ calib: !state.calib });
      if (e.key === 'Escape') close();
    });

    var relayout = function () { measure(); };
    window.addEventListener('resize', relayout);
    window.addEventListener('orientationchange', function () {
      /* iPadOS reports the new size a frame or two after the event. */
      setTimeout(relayout, 60);
      setTimeout(relayout, 320);
    });
    if (window.visualViewport) window.visualViewport.addEventListener('resize', relayout);

    if (el.mural.complete && el.mural.naturalWidth) measure();
    el.mural.addEventListener('load', measure);

    hintTimer = setTimeout(function () { setState({ hint: false }); }, 9000);

    /* iPadOS kiosk guards: no pinch zoom, no double-tap zoom,
       no page-level rubber-band, no long-press callout. */
    document.addEventListener('gesturestart', function (e) { e.preventDefault(); }, { passive: false });
    document.addEventListener('gesturechange', function (e) { e.preventDefault(); }, { passive: false });
    document.addEventListener('dblclick', function (e) { e.preventDefault(); }, { passive: false });
    document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    document.addEventListener('touchmove', function (e) {
      if (e.touches.length > 1) { e.preventDefault(); return; }
      var node = e.target;
      while (node && node !== document) {
        if (node.hasAttribute && node.hasAttribute('data-scrollable')) return;
        node = node.parentNode;
      }
      e.preventDefault();
    }, { passive: false });
    /* Enables :active feedback on iOS Safari. */
    document.addEventListener('touchstart', function () {}, { passive: true });

    render();
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { document.documentElement.classList.remove('boot'); });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
