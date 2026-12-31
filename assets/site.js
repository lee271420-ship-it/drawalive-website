(() => {
  // 匿名访问统计：不用 Cookie，只记页面、语言、来源网站和下载按钮点击
  if (location.hostname === "drawaliveapp.com" && !navigator.webdriver && navigator.sendBeacon) {
    let source = new URLSearchParams(location.search).get("utm_source");
    if (!source) {
      try {
        const host = new URL(document.referrer).hostname;
        source = host === location.hostname ? "internal" : host;
      } catch { source = "direct"; }
    }
    const send = (kind, place) => navigator.sendBeacon(
      "https://drawalive-api.nutrisnap-matt2026.workers.dev/v1/web/event",
      JSON.stringify({ kind, place, path: location.pathname, lang: document.documentElement.lang, source: source.toLowerCase() }));
    send("view");
    const click = (e) => {
      const a = e.target.closest && e.target.closest('a[href*="apps.apple.com"]');
      if (!a || e.button > 1) return;
      const ct = new URL(a.href).searchParams.get("ct") || "";
      send("click", (ct.match(/^web-[a-z]+/) || [""])[0]);
    };
    addEventListener("click", click, true);
    addEventListener("auxclick", click, true);
  }
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seen = "IntersectionObserver" in window;

  // 滚动出现（没有 JS 时内容照常显示）
  if (seen && !calm) {
    document.documentElement.classList.add("js");
    const reveal = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
    }), { threshold: 0.08 });
    document.querySelectorAll(".rv").forEach((el) => reveal.observe(el));
  }

  // 视频进入屏幕才下载和播放
  const load = (v) => {
    const s = v.querySelector("source[data-src]");
    if (s) { s.src = s.dataset.src; s.removeAttribute("data-src"); v.load(); }
  };
  const videos = document.querySelectorAll("video.lazy");
  if (calm || !seen) {
    videos.forEach((v) => { load(v); v.controls = true; });
  } else {
    const play = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { load(e.target); e.target.play().catch(() => { e.target.controls = true; }); }
      else e.target.pause();
    }), { threshold: 0.25 });
    videos.forEach((v) => play.observe(v));
  }
  // 画画点子生成器
  document.querySelectorAll(".gen").forEach((box) => {
    const data = JSON.parse(box.querySelector('script[type="application/json"]').textContent);
    const idea = box.querySelector(".idea");
    const pick = (list) => list[Math.floor(Math.random() * list.length)];
    const next = () => {
      idea.textContent = data.template.replace("{a}", pick(data.a)).replace("{b}", pick(data.b)).replace("{c}", pick(data.c));
      if (!calm && idea.animate) idea.animate([{ transform: "scale(.85)", opacity: 0 }, { transform: "scale(1.04)", opacity: 1 }, { transform: "scale(1)" }], 350);
    };
    box.querySelector("button").addEventListener("click", next);
    next();
  });

  if (calm) return;

  // 首屏：跟随鼠标的轻微视差
  const stage = document.querySelector(".stage");
  if (stage && matchMedia("(pointer: fine)").matches) {
    addEventListener("pointermove", (e) => {
      stage.style.transform = `translate(${(e.clientX / innerWidth - 0.5) * 18}px, ${(e.clientY / innerHeight - 0.5) * 12}px)`;
    }, { passive: true });
  }

  // 进场撒一次彩纸
  const canvas = document.querySelector(".confetti");
  if (!canvas) return;
  const g = canvas.getContext("2d");
  const W = (canvas.width = canvas.clientWidth), H = (canvas.height = canvas.clientHeight);
  const colors = ["#ffd23f", "#ff2d78", "#22d3a0", "#4db5ff", "#fff"];
  const bits = Array.from({ length: Math.min(140, W / 8) }, (_, i) => ({
    x: Math.random() * W, y: -Math.random() * H * 0.6, vx: Math.random() * 2 - 1, vy: 2 + Math.random() * 3,
    a: Math.random() * 6, s: 6 + Math.random() * 7, c: colors[i % colors.length],
  }));
  const start = performance.now();
  (function frame(now) {
    g.clearRect(0, 0, W, H);
    if (now - start > 4200) return;
    g.globalAlpha = Math.min(1, (4200 - (now - start)) / 1200);
    for (const b of bits) {
      b.x += b.vx; b.y += b.vy; b.a += 0.1;
      g.save(); g.translate(b.x, b.y); g.rotate(b.a); g.fillStyle = b.c;
      g.fillRect(-b.s / 2, -b.s / 4, b.s, (b.s / 2) * Math.abs(Math.cos(b.a)) + 1); g.restore();
    }
    requestAnimationFrame(frame);
  })(start);
})();
