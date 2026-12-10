(function () {
  'use strict';

  var fileInp = document.getElementById('file-inp');
  var dropZone = document.getElementById('drop-zone');
  var zoomEl = document.getElementById('zoom');
  var panYEl = document.getElementById('pan-y');
  var panXEl = document.getElementById('pan-x');
  var outSizeEl = document.getElementById('out-size');
  var zoomVal = document.getElementById('zoom-val');
  var panYVal = document.getElementById('pany-val');
  var panXVal = document.getElementById('panx-val');
  var btnDark = document.getElementById('btn-dark');
  var btnRing = document.getElementById('btn-ring');
  var btnReset = document.getElementById('btn-reset');
  var btnExport = document.getElementById('btn-export');
  var liCard = document.getElementById('li-card');
  var cvMain = document.getElementById('cv-main');
  var cv64 = document.getElementById('cv-64');
  var cv48 = document.getElementById('cv-48');
  var cv32 = document.getElementById('cv-32');
  var mSrc = document.getElementById('m-src');
  var mOut = document.getElementById('m-out');
  var mContrast = document.getElementById('m-contrast');

  var state = {
    img: null,
    dark: false,
    ring: false,
  };

  function makeDemoSilhouette() {
    var c = document.createElement('canvas');
    c.width = 900;
    c.height = 1125;
    var g = c.getContext('2d');
    g.fillStyle = '#D7DEE7';
    g.fillRect(0, 0, c.width, c.height);
    // Soft studio key-light vignette
    g.fillStyle = '#E6ECF2';
    g.beginPath();
    g.arc(450, 410, 340, 0, Math.PI * 2);
    g.fill();
    // Tailored shoulders
    g.fillStyle = '#17253B';
    g.beginPath();
    g.ellipse(450, 1040, 330, 290, 0, Math.PI, 0, false);
    g.fill();
    // Shirt collar V
    g.fillStyle = '#F8FAFC';
    g.beginPath();
    g.moveTo(385, 770);
    g.lineTo(450, 930);
    g.lineTo(515, 770);
    g.closePath();
    g.fill();
    // Neck & head silhouette
    g.fillStyle = '#C59B7B';
    g.fillRect(402, 620, 96, 165);
    g.beginPath();
    g.ellipse(450, 445, 148, 192, 0, 0, Math.PI * 2);
    g.fill();
    // Hair cap
    g.fillStyle = '#1E242B';
    g.beginPath();
    g.ellipse(450, 320, 152, 95, 0, Math.PI, 0, false);
    g.fill();
    return c;
  }

  function renderTo(canvas, includeRing) {
    var src = state.img;
    if (!src) return;
    var iw = src.naturalWidth || src.width;
    var ih = src.naturalHeight || src.height;
    var dim = canvas.width;
    var zoom = Number(zoomEl.value) / 100;
    var px = Number(panXEl.value) / 100;
    var py = Number(panYEl.value) / 100;

    var base = Math.max(dim / iw, dim / ih);
    var scale = base * zoom;
    var dw = iw * scale;
    var dh = ih * scale;
    var maxX = Math.max(0, (dw - dim) / 2);
    var maxY = Math.max(0, (dh - dim) / 2);
    var dx = (dim - dw) / 2 - px * maxX;
    var dy = (dim - dh) / 2 - py * maxY;

    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(0, 0, dim, dim);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, dx, dy, dw, dh);

    if (includeRing && state.ring) {
      ctx.save();
      var r = dim / 2;
      var band = Math.round(dim * 0.14);
      ctx.strokeStyle = 'rgba(21, 128, 61, 0.88)';
      ctx.lineWidth = band;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(r, r, r - band / 2, Math.PI * 0.22, Math.PI * 0.96);
      ctx.stroke();
      ctx.restore();
    }
  }

  function evaluateBackdropContrast() {
    var ctx = cv64.getContext('2d');
    try {
      var pts = [
        ctx.getImageData(12, 18, 1, 1).data,
        ctx.getImageData(116, 18, 1, 1).data,
      ];
      var lum = pts.reduce(function (acc, d) {
        return acc + (0.2126 * d[0] + 0.7152 * d[1] + 0.0722 * d[2]);
      }, 0) / pts.length;
      if (lum > 244) {
        mContrast.textContent = 'Very bright backdrop (check Dark Mode)';
      } else if (lum < 32) {
        mContrast.textContent = 'Very dark backdrop (check Dark Mode)';
      } else {
        mContrast.textContent = 'Balanced Light & Dark separation';
      }
    } catch (e) {
      mContrast.textContent = 'Ready';
    }
  }

  function redraw() {
    zoomVal.textContent = zoomEl.value + '%';
    panYVal.textContent = panYEl.value + '%';
    panXVal.textContent = panXEl.value + '%';
    var outDim = Number(outSizeEl.value) || 800;
    if (cvMain.width !== outDim) {
      cvMain.width = outDim;
      cvMain.height = outDim;
    }
    mOut.textContent = outDim + ' \u00d7 ' + outDim + ' px (\u2265400 min)';
    renderTo(cvMain, true);
    renderTo(cv64, true);
    renderTo(cv48, false);
    renderTo(cv32, false);
    evaluateBackdropContrast();
  }

  function loadFile(file) {
    if (!file) return;
    var url = URL.createObjectURL(file);
    var im = new Image();
    im.onload = function () {
      URL.revokeObjectURL(url);
      state.img = im;
      mSrc.textContent = im.naturalWidth + ' \u00d7 ' + im.naturalHeight + ' px';
      redraw();
    };
    im.src = url;
  }

  fileInp.addEventListener('change', function () {
    if (fileInp.files && fileInp.files[0]) loadFile(fileInp.files[0]);
    fileInp.value = '';
  });

  ['dragenter', 'dragover'].forEach(function (ev) {
    dropZone.addEventListener(ev, function (e) { e.preventDefault(); });
  });
  dropZone.addEventListener('drop', function (e) {
    e.preventDefault();
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      loadFile(e.dataTransfer.files[0]);
    }
  });

  [zoomEl, panYEl, panXEl, outSizeEl].forEach(function (el) {
    el.addEventListener('input', redraw);
    el.addEventListener('change', redraw);
  });

  btnDark.addEventListener('click', function () {
    state.dark = !state.dark;
    liCard.classList.toggle('is-dark', state.dark);
    btnDark.classList.toggle('is-on', state.dark);
  });

  btnRing.addEventListener('click', function () {
    state.ring = !state.ring;
    btnRing.classList.toggle('is-on', state.ring);
    redraw();
  });

  btnReset.addEventListener('click', function () {
    zoomEl.value = 118;
    panYEl.value = -16;
    panXEl.value = 0;
    redraw();
  });

  btnExport.addEventListener('click', function () {
    var outDim = Number(outSizeEl.value) || 800;
    var exportCanvas = document.createElement('canvas');
    exportCanvas.width = outDim;
    exportCanvas.height = outDim;
    var prevRing = state.ring;
    state.ring = false;
    renderTo(exportCanvas, false);
    state.ring = prevRing;
    exportCanvas.toBlob(function (blob) {
      if (!blob) return;
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'linkedin-headshot-' + outDim + 'x' + outDim + '.jpg';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        URL.revokeObjectURL(a.href);
        a.remove();
      }, 800);
    }, 'image/jpeg', 0.93);
  });

  state.img = makeDemoSilhouette();
  redraw();
})();
