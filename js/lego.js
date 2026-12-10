/* Growstack AI — isometric LEGO brick renderer (home page).
   Draws bricks at real LEGO proportions (8mm stud pitch, 9.6mm brick height, 4.8mm studs, 1.7mm stud height)
   in isometric view: lit top, two shaded sides, cylinder studs with highlights.

   <span data-lego="4,2,green"></span>            one brick: width x depth in studs, colour
   <div data-stack> ... <li data-brick="4,2,navy,0,0" data-label="…"> ... </div>   a stacked tower (x,y offsets in studs) */
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const COLOURS = {
    green: '#2DA771', sage: '#6E7D63', clay: '#C9603C', navy: '#27375A', sand: '#E4DCCB',
    ink: '#2A2D2F', yellow: '#EDB93C', white: '#F2EFE8', paper: '#F4F1EA',
  };
  const C = Math.cos(Math.PI / 6), S = 0.5;           // isometric axes
  const H = 1.2, STUD_R = 0.3, STUD_H = 0.21;          // in stud-pitch units

  const hex = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const shade = (h, f) => {                            // f > 0 lighten, f < 0 darken
    const c = hex(h).map((v) => Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)));
    return 'rgb(' + c.join(',') + ')';
  };
  let uid = 0;

  // project brick-space point (x right-back, y left-back, z up) to screen
  const P = (x, y, z, u) => [(x - y) * C * u, (x + y) * S * u - z * u];

  function brickShapes(w, d, col, u, ox, oy, oz, id) {
    const base = COLOURS[col] || col;
    const pt = (x, y, z) => { const p = P(x + ox, y + oy, z + oz, u); return p[0].toFixed(2) + ',' + p[1].toFixed(2); };
    const poly = (pts, fill, extra) => '<polygon points="' + pts.join(' ') + '" fill="' + fill + '"' + (extra || '') + '/>';
    let g = '';
    // faces: front-left (y = d), front-right (x = w), top (z = H)
    g += poly([pt(0, d, 0), pt(w, d, 0), pt(w, d, H), pt(0, d, H)], 'url(#' + id + 'L)');
    g += poly([pt(w, 0, 0), pt(w, d, 0), pt(w, d, H), pt(w, 0, H)], 'url(#' + id + 'R)');
    g += poly([pt(0, 0, H), pt(w, 0, H), pt(w, d, H), pt(0, d, H)], 'url(#' + id + 'T)');
    // crisp moulded edges catching the light
    g += '<polyline points="' + [pt(0, d, H), pt(w, d, H), pt(w, 0, H)].join(' ') + '" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="' + (u * .035).toFixed(2) + '" stroke-linejoin="round"/>';
    g += '<line x1="' + pt(w, d, 0).split(',')[0] + '" y1="' + pt(w, d, 0).split(',')[1] + '" x2="' + pt(w, d, H).split(',')[0] + '" y2="' + pt(w, d, H).split(',')[1] + '" stroke="#fff" stroke-opacity=".18" stroke-width="' + (u * .03).toFixed(2) + '"/>';
    // studs, back to front
    const rx = STUD_R * Math.SQRT2 * C * u, ry = STUD_R * Math.SQRT2 * S * u, sh = STUD_H * u;
    const studs = [];
    for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) studs.push([i + .5, j + .5]);
    studs.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]));
    studs.forEach(([sx, sy]) => {
      const [cx, cy] = P(sx + ox, sy + oy, H + oz, u);
      const top = cy - sh;
      g += '<path d="M' + (cx - rx).toFixed(2) + ' ' + cy.toFixed(2) + ' A' + rx.toFixed(2) + ' ' + ry.toFixed(2) + ' 0 0 0 ' + (cx + rx).toFixed(2) + ' ' + cy.toFixed(2) +
           ' V' + top.toFixed(2) + ' H' + (cx - rx).toFixed(2) + ' Z" fill="url(#' + id + 'S)"/>';
      g += '<ellipse cx="' + cx.toFixed(2) + '" cy="' + top.toFixed(2) + '" rx="' + rx.toFixed(2) + '" ry="' + ry.toFixed(2) + '" fill="url(#' + id + 'C)"/>';
      g += '<ellipse cx="' + (cx - rx * .28).toFixed(2) + '" cy="' + (top - ry * .18).toFixed(2) + '" rx="' + (rx * .38).toFixed(2) + '" ry="' + (ry * .3).toFixed(2) + '" fill="#fff" fill-opacity=".38"/>';
    });
    return { g, defs: gradients(id, base) };
  }

  function gradients(id, base) {
    return '<linearGradient id="' + id + 'T" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + shade(base, .2) + '"/><stop offset="1" stop-color="' + shade(base, .04) + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'L" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + shade(base, -.04) + '"/><stop offset="1" stop-color="' + shade(base, -.16) + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'R" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + shade(base, -.24) + '"/><stop offset="1" stop-color="' + shade(base, -.36) + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'S" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + shade(base, -.08) + '"/><stop offset=".35" stop-color="' + shade(base, .14) + '"/><stop offset=".75" stop-color="' + shade(base, -.22) + '"/><stop offset="1" stop-color="' + shade(base, -.34) + '"/></linearGradient>' +
      '<radialGradient id="' + id + 'C" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="' + shade(base, .32) + '"/><stop offset="1" stop-color="' + shade(base, .1) + '"/></radialGradient>';
  }

  // bounding box of a brick in screen units
  function bounds(list, u) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    list.forEach(({ w, d, ox, oy, oz }) => {
      [[0, 0, 0], [w, 0, 0], [0, d, 0], [w, d, 0], [0, 0, H + STUD_H + .1], [w, 0, H + STUD_H + .1], [0, d, H + STUD_H + .1], [w, d, H + STUD_H + .1]].forEach(([x, y, z]) => {
        const [px, py] = P(x + ox, y + oy, z + oz, u);
        minX = Math.min(minX, px); maxX = Math.max(maxX, px); minY = Math.min(minY, py); maxY = Math.max(maxY, py);
      });
    });
    return { minX, minY, maxX, maxY };
  }

  function svgFor(list, u, shadow) {
    const b = bounds(list, u);
    const pad = u * .2;
    const shadowH = shadow ? u * .9 : 0;
    const vb = [b.minX - pad, b.minY - pad, b.maxX - b.minX + pad * 2, b.maxY - b.minY + pad * 2 + shadowH];
    let defs = '', body = '';
    if (shadow) {
      const fid = 'lgs' + (++uid);
      defs += '<filter id="' + fid + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="' + (u * .25).toFixed(1) + '"/></filter>';
      body += '<ellipse cx="' + ((b.minX + b.maxX) / 2).toFixed(1) + '" cy="' + (b.maxY + shadowH * .45).toFixed(1) + '" rx="' + ((b.maxX - b.minX) * .42).toFixed(1) + '" ry="' + (u * .32).toFixed(1) + '" fill="#171916" fill-opacity=".22" filter="url(#' + fid + ')"/>';
    }
    list.forEach((br) => {
      const id = 'lg' + (++uid);
      const s = brickShapes(br.w, br.d, br.col, u, br.ox, br.oy, br.oz, id);
      defs += s.defs; body += '<g class="lego-b"' + (br.i != null ? ' data-i="' + br.i + '"' : '') + '>' + s.g + '</g>';
    });
    return { html: '<svg class="lego-svg" viewBox="' + vb.map((v) => v.toFixed(1)).join(' ') + '" aria-hidden="true" focusable="false"><defs>' + defs + '</defs>' + body + '</svg>', vb };
  }

  // single bricks
  document.querySelectorAll('[data-lego]').forEach((el) => {
    const [w, d, col] = el.dataset.lego.split(',');
    el.innerHTML = svgFor([{ w: +w, d: +d, col, ox: 0, oy: 0, oz: 0 }], 40, el.hasAttribute('data-shadow')).html;
  });

  // stacked towers with callout labels
  document.querySelectorAll('[data-stack]').forEach((stack) => {
    const items = [...stack.querySelectorAll('[data-brick]')];
    const u = 40;
    const list = items.map((li, i) => {
      const [w, d, col, ox, oy] = li.dataset.brick.split(',');
      return { w: +w, d: +d, col, ox: +(ox || 0), oy: +(oy || 0), oz: i * H, i };
    });
    const { html, vb } = svgFor(list, u, true);
    const art = document.createElement('div');
    art.className = 'stack__art';
    art.innerHTML = html;
    stack.prepend(art);
    // legend beside the tower: a swatch in each brick's colour
    items.forEach((li, i) => li.style.setProperty('--sw', COLOURS[list[i].col] || list[i].col));
  });
})();
