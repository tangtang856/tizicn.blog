/* TiziCN Blog - Interactive 3D Node Globe (Zero-dependency Canvas, file:// & HTTPS safe) */
(function () {
  var canvas = document.getElementById('node-globe');
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext('2d');
  var hudTitle = document.getElementById('globe-hud-title');
  var hudMeta = document.getElementById('globe-hud-meta');
  var chipBtns = document.querySelectorAll('.globe-chip[data-node]');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var DEG = Math.PI / 180;

  var nodes = [
    { id: 'CN', label: '国内 BGP 入口', short: 'CN 入口', lat: 31.2, lon: 121.5, color: '#fbbf24', role: 'IEPL/IPLC & 多线 BGP 跨境调度入口', brands: '微风网络 / 暮光网络 / 飞猫云 / 无忧 / 灵猫 / 跨界' },
    { id: 'HK', label: '香港 HKG', short: '香港 HKG', lat: 22.3, lon: 114.2, color: '#5eead4', role: '低延迟亚太主力 · 办公与流媒体通用首选', brands: '14 家机场全覆盖 · 参考基准速度表现突出' },
    { id: 'TW', label: '台湾 TPE', short: '台湾 TPE', lat: 25.0, lon: 121.5, color: '#2dd4bf', role: '繁中区域解锁 · 东亚低丢包备选路由', brands: '巴哈姆特 / 台湾节点常规支持（14 家全覆盖）' },
    { id: 'JP', label: '日本 NRT', short: '日本 NRT', lat: 35.7, lon: 139.7, color: '#5eead4', role: '亚太稳定高带宽 · 适合 4K 影音与跨境开发', brands: '14 家机场全覆盖 · 日区流媒体与大模型可用' },
    { id: 'SG', label: '新加坡 SIN', short: '新加坡 SIN', lat: 1.35, lon: 103.8, color: '#5eead4', role: '东南亚金融与 AI 服务枢纽 · 低风控优选区', brands: 'ChatGPT / Claude / 国际云服务常规支持' },
    { id: 'KR', label: '韩国 ICN', short: '韩国 ICN', lat: 37.5, lon: 126.9, color: '#2dd4bf', role: '东亚补充节点 · 适合小众区域与低延迟访问', brands: '微风网络 / 飞猫云 / 隐形人 / 飞V / 梯子云等覆盖' },
    { id: 'US', label: '美国 LAX/SJC', short: '美国 US', lat: 34.0, lon: -118.2, color: '#5eead4', role: 'OpenAI / Claude / 美区服务核心节点群', brands: '14 家机场全覆盖 · 部分品牌针对性线路优化' },
    { id: 'UK', label: '英国 LHR', short: '英国 UK', lat: 51.5, lon: -0.1, color: '#38bdf8', role: '欧洲学术文献检索 · BBC iPlayer 与欧区办公', brands: '微风网络 / 飞猫云 / 隐形人 / 梯子云 / 浪网等支持' },
    { id: 'DE', label: '德国 FRA', short: '德国 DE', lat: 50.1, lon: 8.7, color: '#38bdf8', role: '欧洲大陆核心机房 · GitHub/海外云厂商低延迟', brands: '微风网络 / 暮光网络 / 跨界 / 灵动云等覆盖' }
  ];

  // Connect CN gateway to major exit clusters
  var routes = ['HK', 'TW', 'JP', 'SG', 'KR', 'US', 'UK', 'DE'];

  // Compact landmass seed clusters [lat, lon] for clean dot-matrix continents
  var landRects = [
    // East Asia & China & Japan & SE Asia
    [22, 42, 100, 124, 4.2], [30, 40, 126, 142, 4.5], [10, 22, 96, 109, 4.2],
    [42, 62, 70, 138, 5.2], [20, 35, 72, 95, 4.8], [-8, 8, 98, 120, 4.5],
    // Middle East & Europe
    [18, 36, 34, 60, 4.8], [38, 60, -8, 36, 4.5],
    // Africa
    [-30, 30, 10, 38, 5.5], [6, 26, -15, 12, 5.2],
    // Australia
    [-36, -14, 115, 150, 4.8],
    // North America
    [26, 56, -124, -72, 5.0], [56, 68, -140, -64, 5.8], [16, 26, -104, -86, 4.8],
    // South America
    [-22, 8, -76, -38, 5.2], [-48, -22, -72, -54, 5.0]
  ];

  var landDots = [];
  for (var r = 0; r < landRects.length; r++) {
    var rect = landRects[r];
    for (var la = rect[0]; la <= rect[1]; la += rect[4]) {
      for (var lo = rect[2]; lo <= rect[3]; lo += rect[4] / Math.max(0.45, Math.cos(la * DEG))) {
        landDots.push(latLonToVec(la, lo));
      }
    }
  }

  function latLonToVec(lat, lon) {
    var phi = (90 - lat) * DEG;
    var theta = (lon + 180) * DEG;
    return {
      x: -Math.sin(phi) * Math.cos(theta),
      y: Math.cos(phi),
      z: Math.sin(phi) * Math.sin(theta)
    };
  }

  function rotateVec(v, rotY, rotX) {
    // Rotate around Y (longitude spin)
    var cy = Math.cos(rotY);
    var sy = Math.sin(rotY);
    var x1 = v.x * cy - v.z * sy;
    var z1 = v.x * sy + v.z * cy;
    // Tilt around X (latitude pitch)
    var cx = Math.cos(rotX);
    var sx = Math.sin(rotX);
    var y2 = v.y * cx - z1 * sx;
    var z2 = v.y * sx + z1 * cx;
    return { x: x1, y: y2, z: z2 };
  }

  function slerp(a, b, t) {
    var dot = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z));
    var omega = Math.acos(dot);
    if (omega < 0.001) return a;
    var sinO = Math.sin(omega);
    var k1 = Math.sin((1 - t) * omega) / sinO;
    var k2 = Math.sin(t * omega) / sinO;
    return {
      x: k1 * a.x + k2 * b.x,
      y: k1 * a.y + k2 * b.y,
      z: k1 * a.z + k2 * b.z
    };
  }

  // Precompute 3D vectors and curved arc control points
  var nodeById = {};
  for (var i = 0; i < nodes.length; i++) {
    nodes[i].vec = latLonToVec(nodes[i].lat, nodes[i].lon);
    nodeById[nodes[i].id] = nodes[i];
  }

  var arcs = [];
  var origin = nodeById['CN'];
  for (var j = 0; j < routes.length; j++) {
    var target = nodeById[routes[j]];
    if (!target) continue;
    var pts = [];
    var steps = 28;
    var dist = Math.acos(Math.max(-1, Math.min(1,
      origin.vec.x * target.vec.x + origin.vec.y * target.vec.y + origin.vec.z * target.vec.z
    )));
    var peak = 0.08 + dist * 0.16;
    for (var s = 0; s <= steps; s++) {
      var u = s / steps;
      var p = slerp(origin.vec, target.vec, u);
      var lift = 1 + Math.sin(u * Math.PI) * peak;
      pts.push({ x: p.x * lift, y: p.y * lift, z: p.z * lift });
    }
    arcs.push({ target: target, pts: pts, offset: j * 0.17 });
  }

  // Camera state: start centered near East Asia / Pacific
  var rotY = 208 * DEG;
  var rotX = 0.34;
  var targetRotY = rotY;
  var targetRotX = rotX;
  var focusing = false;
  var activeId = 'HK';
  var dragging = false;
  var lastX = 0;
  var lastY = 0;
  var hoverId = null;
  var width = 0;
  var height = 0;
  var dpr = 1;
  var screenNodes = [];

  function setActiveNode(id, centerCamera) {
    var n = nodeById[id];
    if (!n) return;
    activeId = id;
    if (hudTitle) hudTitle.textContent = n.label + ' · ' + n.role;
    if (hudMeta) hudMeta.textContent = n.brands;
    for (var k = 0; k < chipBtns.length; k++) {
      var isMatch = chipBtns[k].getAttribute('data-node') === id;
      chipBtns[k].classList.toggle('is-active', isMatch);
    }
    if (centerCamera) {
      // Solve rotY, rotX so node points toward viewer (+z)
      targetRotY = (n.lon + 90) * DEG;
      targetRotX = Math.max(-0.6, Math.min(0.65, n.lat * DEG * 0.72));
      focusing = true;
    }
  }

  for (var b = 0; b < chipBtns.length; b++) {
    chipBtns[b].addEventListener('click', function () {
      var id = this.getAttribute('data-node');
      setActiveNode(id, true);
      if (reduceMotion) draw(performance.now());
    });
  }

  function resize() {
    var rect = canvas.parentElement.getBoundingClientRect();
    width = Math.max(240, Math.round(rect.width));
    height = Math.max(220, Math.round(rect.height));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
  }

  function draw(now) {
    var t = (now || 0) * 0.001;
    if (!dragging) {
      if (focusing) {
        // Smooth shortest angular diff
        var diffY = Math.atan2(Math.sin(targetRotY - rotY), Math.cos(targetRotY - rotY));
        rotY += diffY * 0.085;
        rotX += (targetRotX - rotX) * 0.085;
        if (Math.abs(diffY) < 0.004 && Math.abs(targetRotX - rotX) < 0.004) {
          focusing = false;
        }
      } else if (!reduceMotion && !hoverId) {
        rotY += 0.0022;
      }
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    var cx = width * 0.5;
    var cy = height * 0.51;
    var radius = Math.min(width, height) * 0.39;

    // Atmospheric outer glow
    var glow = ctx.createRadialGradient(cx, cy, radius * 0.68, cx, cy, radius * 1.24);
    glow.addColorStop(0, 'rgba(15, 118, 110, 0.22)');
    glow.addColorStop(0.75, 'rgba(20, 184, 166, 0.09)');
    glow.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.24, 0, Math.PI * 2);
    ctx.fill();

    // Globe sphere surface
    var sphereGrad = ctx.createRadialGradient(
      cx - radius * 0.32, cy - radius * 0.32, radius * 0.08,
      cx, cy, radius
    );
    sphereGrad.addColorStop(0, '#1e293b');
    sphereGrad.addColorStop(0.65, '#0f172a');
    sphereGrad.addColorStop(1, '#090d16');
    ctx.fillStyle = sphereGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();

    // Subtle rim border
    ctx.strokeStyle = 'rgba(94, 234, 212, 0.28)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    // Faint latitude lines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
    ctx.lineWidth = 0.75;
    for (var lat = -60; lat <= 60; lat += 30) {
      ctx.beginPath();
      var started = false;
      for (var lon = -180; lon <= 180; lon += 10) {
        var pv = rotateVec(latLonToVec(lat, lon), rotY, rotX);
        if (pv.z > 0) {
          var px = cx + pv.x * radius;
          var py = cy - pv.y * radius;
          if (!started) { ctx.moveTo(px, py); started = true; }
          else ctx.lineTo(px, py);
        } else {
          started = false;
        }
      }
      ctx.stroke();
    }

    // Dot-matrix landmass
    for (var d = 0; d < landDots.length; d++) {
      var ld = rotateVec(landDots[d], rotY, rotX);
      if (ld.z > -0.05) {
        var alpha = Math.max(0.08, Math.min(0.62, ld.z * 0.7 + 0.12));
        ctx.fillStyle = 'rgba(148, 163, 184, ' + alpha.toFixed(2) + ')';
        ctx.fillRect(cx + ld.x * radius - 0.9, cy - ld.y * radius - 0.9, 1.8, 1.8);
      }
    }

    // Curved IEPL/IPLC node routes + traveling light pulse
    for (var a = 0; a < arcs.length; a++) {
      var arc = arcs[a];
      var isFocusArc = arc.target.id === activeId || arc.target.id === hoverId;
      ctx.beginPath();
      var arcDrawn = false;
      for (var pIdx = 0; pIdx < arc.pts.length; pIdx++) {
        var rv = rotateVec(arc.pts[pIdx], rotY, rotX);
        if (rv.z > -0.15) {
          var ax = cx + rv.x * radius;
          var ay = cy - rv.y * radius;
          if (!arcDrawn) { ctx.moveTo(ax, ay); arcDrawn = true; }
          else ctx.lineTo(ax, ay);
        } else {
          arcDrawn = false;
        }
      }
      ctx.strokeStyle = isFocusArc ? 'rgba(94, 234, 212, 0.85)' : 'rgba(20, 184, 166, 0.34)';
      ctx.lineWidth = isFocusArc ? 1.8 : 1.05;
      ctx.stroke();

      // Animated data packet pulse along route
      if (!reduceMotion) {
        var pulseT = (t * 0.48 + arc.offset) % 1;
        var idx = Math.min(arc.pts.length - 1, Math.floor(pulseT * (arc.pts.length - 1)));
        var pvPacket = rotateVec(arc.pts[idx], rotY, rotX);
        if (pvPacket.z > 0) {
          ctx.fillStyle = '#fde68a';
          ctx.beginPath();
          ctx.arc(cx + pvPacket.x * radius, cy - pvPacket.y * radius, isFocusArc ? 2.6 : 1.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Airport nodes (pulse rings + labels)
    screenNodes = [];
    ctx.font = '600 11px "PingFang SC", "Microsoft YaHei", sans-serif';
    for (var n = 0; n < nodes.length; n++) {
      var node = nodes[n];
      var nv = rotateVec(node.vec, rotY, rotX);
      if (nv.z <= 0.04) continue;
      var sx = cx + nv.x * radius;
      var sy = cy - nv.y * radius;
      var isSel = node.id === activeId || node.id === hoverId;
      screenNodes.push({ id: node.id, x: sx, y: sy, z: nv.z });

      // Animated pulse ring
      if (!reduceMotion) {
        var ringPhase = (t * 0.9 + n * 0.25) % 1;
        var ringR = 4 + ringPhase * (isSel ? 12 : 8);
        ctx.strokeStyle = isSel ? 'rgba(251, 191, 36, ' + (1 - ringPhase).toFixed(2) + ')' : 'rgba(94, 234, 212, ' + ((1 - ringPhase) * 0.65).toFixed(2) + ')';
        ctx.lineWidth = isSel ? 1.5 : 1;
        ctx.beginPath();
        ctx.arc(sx, sy, ringR, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Node core dot
      ctx.fillStyle = isSel ? '#fbbf24' : node.color;
      ctx.beginPath();
      ctx.arc(sx, sy, isSel ? 4.4 : 3.2, 0, Math.PI * 2);
      ctx.fill();

      // Label tag
      if (nv.z > 0.24 || isSel) {
        ctx.fillStyle = isSel ? '#fef3c7' : '#e2e8f0';
        ctx.fillText(node.short, sx + 7, sy + 3.5);
      }
    }
  }

  function findHit(clientX, clientY) {
    var rect = canvas.getBoundingClientRect();
    var mx = clientX - rect.left;
    var my = clientY - rect.top;
    var best = null;
    var bestD = 18;
    for (var i = 0; i < screenNodes.length; i++) {
      var dx = screenNodes[i].x - mx;
      var dy = screenNodes[i].y - my;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d < bestD) { bestD = d; best = screenNodes[i].id; }
    }
    return best;
  }

  canvas.addEventListener('pointerdown', function (e) {
    var hit = findHit(e.clientX, e.clientY);
    if (hit) {
      setActiveNode(hit, false);
    }
    dragging = true;
    focusing = false;
    lastX = e.clientX;
    lastY = e.clientY;
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    }
  });

  canvas.addEventListener('pointermove', function (e) {
    if (dragging) {
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotY -= dx * 0.007;
      rotX = Math.max(-0.75, Math.min(0.75, rotX + dy * 0.007));
      if (reduceMotion) draw(performance.now());
    } else {
      hoverId = findHit(e.clientX, e.clientY);
      canvas.style.cursor = hoverId ? 'pointer' : 'grab';
    }
  });

  window.addEventListener('pointerup', function () {
    dragging = false;
  });

  resize();
  setActiveNode('HK', false);
  window.addEventListener('resize', function () {
    resize();
    if (reduceMotion) draw(performance.now());
  });

  if (reduceMotion) {
    draw(0);
  } else {
    function loop(now) {
      draw(now);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
})();
