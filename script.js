/* Shakthi Prakash Jayashankar — portfolio interactions */
(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- particle network background ---------- */
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let W = 0, H = 0;

  function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    const target = Math.min(90, Math.floor((W * H) / 22000));
    while (particles.length < target) particles.push(newParticle());
    particles.length = target;
  }

  function newParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.4,
    };
  }

  const LINK_DIST = 130;

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(148, 163, 200, 0.55)";
      ctx.fill();
    }
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d = Math.hypot(dx, dy);
        if (d < LINK_DIST) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${0.14 * (1 - d / LINK_DIST)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawParticles);
  }

  if (!prefersReducedMotion) {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    drawParticles();
  }

  /* ---------- cursor glow ---------- */
  const glow = document.querySelector(".cursor-glow");
  if (glow && !prefersReducedMotion && matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (e) => {
      glow.style.opacity = "1";
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    });
  }

  /* ---------- scroll progress + nav state ---------- */
  const progress = document.querySelector(".scroll-progress");
  const nav = document.getElementById("nav");
  let lastY = 0;

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    nav.classList.toggle("scrolled", y > 24);
    // hide nav when scrolling down past the hero, show on scroll-up
    nav.classList.toggle("hidden", y > window.innerHeight * 0.9 && y > lastY);
    lastY = y;
  }, { passive: true });

  /* ---------- mobile menu ---------- */
  const burger = document.getElementById("nav-burger");
  const navLinks = document.getElementById("nav-links");
  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      burger.classList.remove("open");
      navLinks.classList.remove("open");
    })
  );

  /* ---------- typing rotator ---------- */
  const roles = [
    "deep learning pipelines.",
    "multi-agent AI systems.",
    "multimodal models.",
    "autonomous robots.",
    "things that actually ship.",
  ];
  const typedEl = document.getElementById("typed");
  let roleIdx = 0, charIdx = 0, deleting = false;

  function typeTick() {
    const word = roles[roleIdx];
    charIdx += deleting ? -1 : 1;
    typedEl.textContent = word.slice(0, charIdx);
    let delay = deleting ? 38 : 72;
    if (!deleting && charIdx === word.length) { delay = 1800; deleting = true; }
    else if (deleting && charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; delay = 350; }
    setTimeout(typeTick, delay);
  }
  if (prefersReducedMotion) typedEl.textContent = roles[0];
  else typeTick();

  /* ---------- reveal on scroll ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- animated counters ---------- */
  const counterObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        counterObserver.unobserve(el);
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || "";
        const dur = 1400;
        const t0 = performance.now();
        (function step(t) {
          const k = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - k, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (k < 1) requestAnimationFrame(step);
        })(t0);
      }
    },
    { threshold: 0.6 }
  );
  document.querySelectorAll(".stat-num").forEach((el) => counterObserver.observe(el));

  /* ---------- project card spotlight ---------- */
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - rect.left + "px");
      card.style.setProperty("--my", e.clientY - rect.top + "px");
    });
  });

  /* ---------- project filtering ---------- */
  const filterBar = document.getElementById("filter-bar");
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      const show = filter === "all" || card.dataset.cat === filter;
      card.classList.toggle("filtered-out", !show);
      if (show) {
        card.classList.remove("visible");
        requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add("visible")));
      }
    });
  });

  /* ---------- live GitHub stars ---------- */
  fetch("https://api.github.com/users/ShakthiPrakashJ/repos?per_page=100")
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((repos) => {
      const stars = Object.fromEntries(repos.map((r) => [r.name, r.stargazers_count]));
      document.querySelectorAll(".project-card").forEach((card) => {
        const badge = card.querySelector("[data-stars]");
        const n = stars[card.dataset.repo];
        if (badge && typeof n === "number") badge.textContent = `★ ${n}`;
      });
    })
    .catch(() => {
      /* rate-limited or offline — badges keep their placeholder */
      document.querySelectorAll("[data-stars]").forEach((b) => (b.style.display = "none"));
    });

  /* ---------- active nav link highlighting ---------- */
  const sections = document.querySelectorAll("section[id]");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = entry.target.id;
        navLinks.querySelectorAll("a").forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === "#" + id)
        );
      }
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  /* ---------- footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
