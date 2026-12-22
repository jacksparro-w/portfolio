// ==================== RESUME DATA ====================
    const BUILD_DETAILS = {
      auction: {
        badge: 'Internship & Project • Dec 2025 – 18 Jan 2026',
        title: 'FastAPI Backend for Auction App',
        summary: 'Scalable FastAPI backend services powering auction workflows and React Native client integration.',
        gradient: 'linear-gradient(145deg, #065f46 0%, #10b981 55%, #6ee7b7 100%)',
        tags: ['Python', 'FastAPI', 'REST APIs', 'React Native Integration'],
        bullets: [
          'Designed and developed FastAPI backend services for an auction-based application.',
          'Implemented scalable RESTful APIs for auction workflows, request handling, and application data.',
          'Integrated the FastAPI backend with a React Native frontend through API communication.',
          'Focused on clear API structure, request handling, and maintainable backend implementation.'
        ]
      },
      ecommerce: {
        badge: 'Backend Project • Java & Spring Boot',
        title: 'Spring Boot E-Commerce Backend',
        summary: 'Layered Controller, Service, and JPA Repository backend handling core product CRUD operations.',
        gradient: 'linear-gradient(145deg, #1e3a8a 0%, #3b82f6 55%, #93c5fd 100%)',
        tags: ['Java', 'Spring Boot', 'JPA', 'PostgreSQL', 'Postman'],
        bullets: [
          'Developed a basic E-Commerce backend application using Java and Spring Boot.',
          'Designed REST APIs for core e-commerce operations including product creation, retrieval, update, and deletion.',
          'Implemented backend business logic using a layered Controller, Service, and Repository architecture.',
          'Worked with JPA-based data access and PostgreSQL/MySQL-oriented database concepts for persistent product data.',
          'Tested and validated API endpoints during backend development using API testing tools.'
        ]
      },
      edna: {
        badge: 'Full-Stack & AI • LLM Integration',
        title: 'E-DNA Analysis',
        summary: 'Full-stack E-DNA analysis application connecting LLM-based workflows across frontend and backend.',
        gradient: 'linear-gradient(145deg, #92400e 0%, #f59e0b 55%, #fde68a 100%)',
        tags: ['Full-Stack', 'Generative AI', 'LLM Integration', 'React.js'],
        bullets: [
          'Contributed to problem-solving and full-stack development for an E-DNA analysis solution.',
          'Worked with LLM-based functionality and application integration to support the project workflow.',
          'Participated in implementing application features and connecting frontend and backend components.'
        ]
      }
    };

    const SLIDE_KEYS = ['auction', 'ecommerce', 'edna'];
    let currentSlide = 0;

    // ==================== MOSAIC FADE GENERATOR ====================
    function buildMosaic(id, invert) {
      const el = document.getElementById(id);
      if (!el) return;
      const rows = 4;
      const cols = 24;
      let html = '';
      for (let r = 0; r < rows; r++) {
        const ratio = invert ? (rows - 1 - r) / (rows - 1) : r / (rows - 1);
        for (let c = 0; c < cols; c++) {
          const jitter = ((r * 13 + c * 7) % 10) / 14;
          const show = ratio === 1 || (ratio + jitter > 0.72);
          const alpha = ratio === 1 ? 1 : show ? (0.45 + ratio * 0.55) : 0;
          html += `<div class="mosaic-cell" style="background:rgba(245,245,242,${alpha.toFixed(2)})"></div>`;
        }
      }
      el.innerHTML = html;
    }

    // ==================== WORKSPACE INTERACTIVE DOCK ====================
    function renderWorkspaceApp(app) {
      const pane = document.getElementById('workspacePane');
      document.querySelectorAll('.dock-btn').forEach((btn) => {
        const active = btn.dataset.app === app;
        btn.className = active
          ? 'dock-btn relative w-10 h-10 rounded-xl bg-[#171717] text-white flex items-center justify-center transition-all shadow-sm'
          : 'dock-btn relative w-10 h-10 rounded-xl bg-white text-neutral-600 border border-black/[0.07] hover:text-[#171717] flex items-center justify-center transition-all';
      });

      if (app === 'overview') {
        pane.innerHTML = `
          <div class="space-y-5">
            <div>
              <h3 class="text-lg font-semibold">Good day &mdash; Brajin S J's Engineering Workspace</h3>
              <p class="text-xs text-neutral-500 mt-0.5">Full-Stack Developer &bull; React, Next.js, FastAPI, Spring Boot, PostgreSQL &amp; Generative AI</p>
            </div>
            <div class="grid grid-cols-3 gap-3">
              <div class="rounded-xl border border-black/[0.07] p-3.5 bg-[#FAFAF8]">
                <div class="text-[11px] text-neutral-500">B.E. CSE CGPA</div>
                <div class="text-xl font-semibold mt-1">8.35</div>
                <div class="text-[11px] text-emerald-600 mt-1">2023 – 2027</div>
              </div>
              <div class="rounded-xl border border-black/[0.07] p-3.5 bg-[#FAFAF8]">
                <div class="text-[11px] text-neutral-500">12th Standard</div>
                <div class="text-xl font-semibold mt-1">90%</div>
                <div class="text-[11px] text-sky-600 mt-1">2022 – 2023</div>
              </div>
              <div class="rounded-xl border border-black/[0.07] p-3.5 bg-[#FAFAF8]">
                <div class="text-[11px] text-neutral-500">Core Projects</div>
                <div class="text-xl font-semibold mt-1">3</div>
                <div class="text-[11px] text-emerald-600 mt-1">API &bull; AI &bull; Full-Stack</div>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div class="rounded-xl border border-dashed border-black/15 p-3 space-y-2">
                <div class="text-[11px] font-semibold text-neutral-500">Backend APIs</div>
                <div class="text-xs bg-[#F5F5F2] rounded-lg p-2 font-medium">Spring Boot E-Commerce</div>
                <div class="text-xs bg-[#F5F5F2] rounded-lg p-2 font-medium">JPA + PostgreSQL CRUD</div>
              </div>
              <div class="rounded-xl border border-dashed border-black/15 p-3 space-y-2">
                <div class="text-[11px] font-semibold text-neutral-500">Internship Delivery</div>
                <div class="text-xs bg-[#F5F5F2] rounded-lg p-2 font-medium">FastAPI Auction Service</div>
                <div class="text-xs bg-[#F5F5F2] rounded-lg p-2 font-medium">React Native Integration</div>
              </div>
              <div class="rounded-xl border border-dashed border-black/15 p-3 space-y-2">
                <div class="text-[11px] font-semibold text-neutral-500">Full-Stack &amp; AI</div>
                <div class="text-xs bg-[#F5F5F2] rounded-lg p-2 font-medium">E-DNA LLM Workflow</div>
                <div class="text-xs bg-[#F5F5F2] rounded-lg p-2 font-medium">JWT &amp; RBAC Auth</div>
              </div>
            </div>
          </div>`;
      } else if (app === 'projects') {
        pane.innerHTML = `
          <div class="space-y-3">
            <h3 class="text-base font-semibold">Featured Projects (3)</h3>
            ${SLIDE_KEYS.map((k) => {
              const p = BUILD_DETAILS[k];
              return `<button type="button" data-open-modal="${k}" class="w-full text-left p-3.5 rounded-xl border border-black/[0.08] hover:border-black/25 bg-[#FAFAF8] transition-all">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-semibold text-sm">${p.title}</span>
                  <span class="text-[11px] text-neutral-500">Inspect &rarr;</span>
                </div>
                <p class="text-xs text-neutral-600 mt-1">${p.summary}</p>
              </button>`;
            }).join('')}
          </div>`;
        pane.querySelectorAll('[data-open-modal]').forEach((b) => b.addEventListener('click', () => openDetailModal(b.dataset.openModal)));
      } else if (app === 'internship') {
        pane.innerHTML = `
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-base font-semibold">Auction App Backend &mdash; FastAPI Developer</h3>
              <span class="text-xs font-mono text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">Dec 2025 – 18 Jan 2026</span>
            </div>
            <ul class="space-y-2.5 text-sm text-neutral-700 pt-1">
              <li>&bull; Designed and developed FastAPI backend services for an auction-based application.</li>
              <li>&bull; Implemented RESTful APIs for auction workflows, request handling, and application data.</li>
              <li>&bull; Integrated the FastAPI backend with a React Native frontend through API integration.</li>
            </ul>
          </div>`;
      } else if (app === 'skills') {
        pane.innerHTML = `
          <div class="space-y-3 text-xs">
            <h3 class="text-base font-semibold">Technical Skills</h3>
            <div><span class="font-semibold text-neutral-500">Languages:</span> Python, Java, JavaScript</div>
            <div><span class="font-semibold text-neutral-500">Frontend:</span> React.js, Next.js, HTML, CSS, Tailwind CSS, TypeScript</div>
            <div><span class="font-semibold text-neutral-500">Backend &amp; DB:</span> Spring Boot, FastAPI, Django (Basic), REST APIs, PostgreSQL</div>
            <div><span class="font-semibold text-neutral-500">Security &amp; AI:</span> JWT Authentication, RBAC, Generative AI, AI Chatbots, Prompt Engineering</div>
            <div><span class="font-semibold text-neutral-500">Tools:</span> Git, GitHub, Vercel, Netlify, Docker, VS Code, Postman</div>
          </div>`;
      } else if (app === 'education') {
        pane.innerHTML = `
          <div class="space-y-3.5 text-sm">
            <h3 class="text-base font-semibold">Education</h3>
            <div class="p-3.5 rounded-xl bg-[#FAFAF8] border border-black/[0.07]">
              <div class="font-semibold">Hindusthan College of Engineering and Technology</div>
              <div class="text-xs text-neutral-600 mt-0.5">B.E. Computer Science and Engineering &bull; CGPA 8.35 &bull; 2023 – 2027</div>
            </div>
            <div class="p-3.5 rounded-xl bg-[#FAFAF8] border border-black/[0.07]">
              <div class="font-semibold">S.N.M. Hindu Vidyalaya Matric Higher Secondary School</div>
              <div class="text-xs text-neutral-600 mt-0.5">12th Standard — 90% (2022–2023) &bull; 10th Standard — Pass (2020–2021)</div>
            </div>
          </div>`;
      }
      lucide.createIcons();
    }

    function appendWorkspaceReply(question) {
      const log = document.getElementById('workspaceChatLog');
      const q = question.toLowerCase();
      let reply = 'Brajin is a Full-Stack Developer skilled in React, Next.js, Java/Spring Boot, Python/FastAPI, PostgreSQL, and Generative AI.';
      if (q.includes('skill') || q.includes('stack') || q.includes('tech')) {
        reply = 'Core stack: Python, Java, JavaScript/TypeScript, React.js, Next.js, Spring Boot, FastAPI, Django (Basic), PostgreSQL, JWT/RBAC, Generative AI, and Docker.';
      } else if (q.includes('edu') || q.includes('cgpa') || q.includes('college')) {
        reply = 'B.E. Computer Science & Engineering at Hindusthan College of Engineering and Technology (2023–2027, CGPA 8.35); 12th Standard 90%.';
      } else if (q.includes('contact') || q.includes('email') || q.includes('phone')) {
        reply = 'Email: brajinbrajin10@gmail.com | Phone: +91 9952557410 | GitHub: jacksparro-w | LinkedIn: brajin-s-j.';
      }
      log.innerHTML += `
        <div class="bg-[#171717] text-white rounded-2xl rounded-tr-sm px-3.5 py-2 ml-6">${question}</div>
        <div class="bg-white border border-black/[0.07] text-neutral-700 rounded-2xl rounded-tl-sm px-3.5 py-2 mr-4 leading-relaxed">${reply}</div>
      `;
      log.scrollTop = log.scrollHeight;
    }

    // ==================== SECTION 4 CAROUSEL ====================
    function renderCarousel(idx) {
      currentSlide = (idx + SLIDE_KEYS.length) % SLIDE_KEYS.length;
      const key = SLIDE_KEYS[currentSlide];
      const item = BUILD_DETAILS[key];

      document.querySelectorAll('.slide-tab').forEach((t) => {
        const active = Number(t.dataset.slide) === currentSlide;
        t.className = active
          ? 'slide-tab px-4 py-2 rounded-full text-xs font-medium bg-[#171717] text-white transition-all'
          : 'slide-tab px-4 py-2 rounded-full text-xs font-medium bg-white border border-black/10 text-neutral-600 hover:text-[#171717] transition-all';
      });

      document.getElementById('carouselStage').innerHTML = `
        <div class="bg-white rounded-[24px] border border-black/[0.08] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
          <div class="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between text-white min-h-[260px]" style="background:${item.gradient}">
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-medium">Featured Build 0${currentSlide + 1}</span>
              <button type="button" id="carouselInspectBtn" class="px-3 py-1 rounded-full bg-white text-[#171717] text-xs font-medium hover:opacity-90 transition-opacity">Details &nearr;</button>
            </div>
            <div class="mt-8">
              <div class="text-xs text-white/85">${item.badge}</div>
              <h3 class="font-serif text-3xl sm:text-4xl mt-1">${item.title}</h3>
              <div class="flex flex-wrap gap-1.5 mt-4">
                ${item.tags.map((tg) => `<span class="px-2.5 py-0.5 rounded-full bg-black/20 text-[11px]">${tg}</span>`).join('')}
              </div>
            </div>
          </div>
          <div class="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <div class="text-xs uppercase tracking-wider text-neutral-400 font-medium">Engineering Activity Log</div>
            <div class="space-y-3">
              ${item.bullets.slice(0, 3).map((b, i) => `
                <div class="flex items-start gap-3 p-3.5 rounded-xl bg-[#FAFAF8] border border-black/[0.06] text-sm text-neutral-700">
                  <span class="w-6 h-6 rounded-lg bg-[#171717] text-white text-[11px] font-mono flex items-center justify-center shrink-0">0${i + 1}</span>
                  <span>${b}</span>
                </div>`).join('')}
            </div>
          </div>
        </div>`;

      document.getElementById('carouselInspectBtn').addEventListener('click', () => openDetailModal(key));

      document.getElementById('carouselDots').innerHTML = SLIDE_KEYS.map((_, i) => `
        <button type="button" data-dot="${i}" aria-label="Go to slide ${i + 1}" class="h-2 rounded-full transition-all ${
          i === currentSlide ? 'w-7 bg-[#171717]' : 'w-2 bg-neutral-300 hover:bg-neutral-400'
        }"></button>`).join('');

      document.querySelectorAll('[data-dot]').forEach((d) => d.addEventListener('click', () => renderCarousel(Number(d.dataset.dot))));
    }

    // ==================== FIXED HERO ANIMATIONS (ALL 12 LAYERS) ====================
    let feedTimers = [];
    function playNotificationFeed() {
      feedTimers.forEach(clearTimeout);
      feedTimers = [];
      const cards = document.querySelectorAll('.ios-notif');
      cards.forEach((c) => c.classList.remove('shown'));
      cards.forEach((card, idx) => {
        const t = setTimeout(() => card.classList.add('shown'), 650 + idx * 900);
        feedTimers.push(t);
      });
    }

    function initAmbientMotes() {
      const canvas = document.getElementById('ambientCanvas');
      const ctx = canvas.getContext('2d');
      const hero = document.getElementById('home');
      let w = 0, h = 0, t = 0;
      const mouse = { x: -9999, y: -9999 };
      let motes = [], petals = [], steam = [], ripples = [], waterGlints = [], birds = [], clouds = [], cubeSparks = [], bokeh = [], droplets = [], windRibbons = [], clickBursts = [];

      function resize() {
        w = canvas.width = canvas.offsetWidth;
        h = canvas.height = canvas.offsetHeight;
        motes = Array.from({ length: 48 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.1 + 0.7, vx: (Math.random() - 0.25) * 0.32, vy: -(Math.random() * 0.26 + 0.08), phase: Math.random() * Math.PI * 2, a: Math.random() * 0.5 + 0.22 }));
        const petalColors = ['rgba(255,232,200,0.8)', 'rgba(182,235,168,0.78)', 'rgba(255,214,175,0.78)', 'rgba(255,250,235,0.82)'];
        petals = Array.from({ length: 16 }, () => ({ x: Math.random() * w, y: Math.random() * h, rx: Math.random() * 4.5 + 3.2, ry: Math.random() * 2.2 + 1.4, vx: -(Math.random() * 0.65 + 0.35), vy: Math.random() * 0.42 + 0.18, rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 0.035, sway: Math.random() * Math.PI * 2, color: petalColors[Math.floor(Math.random() * petalColors.length)] }));
        clouds = Array.from({ length: 5 }, (_, i) => ({ x: (w / 5) * i + Math.random() * 140, y: h * (0.14 + Math.random() * 0.34), rx: Math.random() * 110 + 95, ry: Math.random() * 26 + 18, vx: Math.random() * 0.16 + 0.09, a: Math.random() * 0.09 + 0.05 }));
        birds = Array.from({ length: 5 }, (_, i) => ({ x: Math.random() * w, y: h * (0.20 + i * 0.045), vx: Math.random() * 0.45 + 0.35, wing: Math.random() * Math.PI * 2, scale: Math.random() * 0.5 + 0.55 }));
        waterGlints = Array.from({ length: 14 }, () => ({ ox: (Math.random() - 0.5) * 0.24, oy: (Math.random() - 0.5) * 0.075, phase: Math.random() * Math.PI * 2, speed: Math.random() * 0.045 + 0.025, size: Math.random() * 2.2 + 1.0 }));
        ripples = [{ r: 6, maxR: 92 }, { r: 38, maxR: 92 }, { r: 68, maxR: 92 }];
        steam = Array.from({ length: 9 }, (_, i) => ({ progress: i / 9, drift: (Math.random() - 0.5) * 18, size: Math.random() * 10 + 8, speed: 0.0042 + Math.random() * 0.002 }));
        cubeSparks = Array.from({ length: 12 }, (_, i) => ({ angle: (Math.PI * 2 * i) / 12, dist: 16 + Math.random() * 20, speed: (Math.random() * 0.018 + 0.01) * (i % 2 === 0 ? 1 : -1), size: Math.random() * 1.8 + 0.9 }));
        bokeh = Array.from({ length: 9 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 26 + 14, vx: (Math.random() - 0.3) * 0.16, vy: -(Math.random() * 0.12 + 0.04), phase: Math.random() * Math.PI * 2, a: Math.random() * 0.08 + 0.03 }));
        droplets = [{ y: h * 0.72, speed: 2.3, wait: 0 }];
        windRibbons = Array.from({ length: 3 }, (_, i) => ({ x: -260 - i * 320, y: h * (0.18 + i * 0.14), len: 170 + Math.random() * 90, vx: 1.55 + Math.random() * 0.65, amp: 10 + Math.random() * 8, phase: Math.random() * Math.PI * 2, a: 0.22 + Math.random() * 0.12 }));
      }

      hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      });
      hero.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });
      hero.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        const rect = hero.getBoundingClientRect();
        const cx = e.clientX - rect.left, cy = e.clientY - rect.top;
        for (let i = 0; i < 14; i++) {
          const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.3, spd = 0.9 + Math.random() * 1.9;
          clickBursts.push({ x: cx, y: cy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r: 1.4 + Math.random() * 1.8, life: 1 });
        }
      });

      window.addEventListener('resize', resize);
      resize();

      function tick() {
        t += 0.016;
        ctx.clearRect(0, 0, w, h);

        for (const c of clouds) {
          c.x += c.vx;
          if (c.x - c.rx > w + 40) c.x = -c.rx - 40;
          const grad = ctx.createRadialGradient(c.x, c.y, 4, c.x, c.y, c.rx);
          grad.addColorStop(0, `rgba(255,255,255,${c.a})`);
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.save(); ctx.translate(c.x, c.y); ctx.scale(1, c.ry / c.rx);
          ctx.beginPath(); ctx.arc(0, 0, c.rx, 0, Math.PI * 2); ctx.fillStyle = grad; ctx.fill(); ctx.restore();
        }

        ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.25;
        for (const b of birds) {
          b.x += b.vx; b.wing += 0.075;
          if (b.x > w + 30) { b.x = -30; b.y = h * (0.18 + Math.random() * 0.25); }
          const flap = Math.sin(b.wing) * 3.5 * b.scale, span = 6.5 * b.scale;
          ctx.beginPath();
          ctx.moveTo(b.x - span, b.y - flap);
          ctx.quadraticCurveTo(b.x - span * 0.4, b.y - 3 * b.scale, b.x, b.y);
          ctx.quadraticCurveTo(b.x + span * 0.4, b.y - 3 * b.scale, b.x + span, b.y - flap);
          ctx.stroke();
        }

        const basinX = w * 0.22, basinY = h * 0.875, maxBasinR = Math.min(w * 0.145, 165);
        for (const rp of ripples) {
          rp.r += 0.38;
          if (rp.r > maxBasinR) rp.r = 4;
          const alpha = (1 - rp.r / maxBasinR) * 0.48;
          ctx.beginPath(); ctx.ellipse(basinX, basinY, rp.r, rp.r * 0.26, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(224,247,255,${alpha.toFixed(3)})`; ctx.lineWidth = 1.3; ctx.stroke();
        }
        for (const g of waterGlints) {
          g.phase += g.speed;
          const ga = Math.max(0, Math.sin(g.phase)) * 0.72;
          if (ga > 0.05) { ctx.beginPath(); ctx.arc(basinX + g.ox * w, basinY + g.oy * h, g.size, 0, Math.PI * 2); ctx.fillStyle = `rgba(255,255,240,${ga.toFixed(3)})`; ctx.fill(); }
        }

        const cubeX = w * 0.545, cubeY = h * 0.835, pulse = 0.65 + Math.sin(t * 2.2) * 0.35;
        const cubeGrad = ctx.createRadialGradient(cubeX, cubeY, 2, cubeX, cubeY, 46 * pulse);
        cubeGrad.addColorStop(0, `rgba(125,249,255,${(0.34 * pulse).toFixed(3)})`);
        cubeGrad.addColorStop(1, 'rgba(125,249,255,0)');
        ctx.beginPath(); ctx.arc(cubeX, cubeY, 46 * pulse, 0, Math.PI * 2); ctx.fillStyle = cubeGrad; ctx.fill();
        for (const sp of cubeSparks) {
          sp.angle += sp.speed;
          ctx.beginPath(); ctx.arc(cubeX + Math.cos(sp.angle) * sp.dist, cubeY + Math.sin(sp.angle) * sp.dist * 0.65 - 4, sp.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(224,252,255,${Math.max(0.1, 0.45 + Math.sin(t * 3 + sp.angle) * 0.4).toFixed(3)})`; ctx.fill();
        }

        const mugX = w * 0.785, mugY = h * 0.745;
        for (const st of steam) {
          st.progress += st.speed; if (st.progress >= 1) st.progress = 0;
          const sy = mugY - st.progress * 72, sx = mugX + Math.sin(st.progress * Math.PI * 2.4 + t) * 9 + st.drift * st.progress, sr = st.size * (0.6 + st.progress * 1.15);
          const sGrad = ctx.createRadialGradient(sx, sy, 1, sx, sy, sr);
          sGrad.addColorStop(0, `rgba(255,252,245,${(Math.sin(st.progress * Math.PI) * 0.24).toFixed(3)})`);
          sGrad.addColorStop(1, 'rgba(255,252,245,0)');
          ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fillStyle = sGrad; ctx.fill();
        }

        for (const m of motes) {
          m.phase += 0.03;
          const dx = m.x - mouse.x, dy = m.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 130 && d > 1) { m.x += (dx / d) * 0.75; m.y += (dy / d) * 0.75; }
          m.x += m.vx + Math.sin(m.phase) * 0.14; m.y += m.vy;
          if (m.y < -12) { m.y = h + 12; m.x = Math.random() * w; }
          if (m.x > w + 12) m.x = -12; if (m.x < -12) m.x = w + 12;
          ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,252,224,${(m.a * (0.65 + 0.35 * Math.sin(m.phase * 1.4))).toFixed(3)})`; ctx.fill();
        }

        for (const p of petals) {
          p.sway += 0.025; p.rot += p.vrot;
          p.x += p.vx + Math.sin(p.sway) * 0.35; p.y += p.vy + Math.cos(p.sway * 0.8) * 0.18;
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 140 && d > 1) { p.x += (dx / d) * 1.1; p.y += (dy / d) * 0.8; }
          if (p.x < -20 || p.y > h + 20) { p.x = Math.random() * (w * 0.8) + w * 0.25; p.y = -15; }
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.beginPath(); ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2); ctx.fillStyle = p.color; ctx.fill(); ctx.restore();
        }

        for (const wr of windRibbons) {
          wr.x += wr.vx; wr.phase += 0.035;
          if (wr.x - wr.len > w + 120) { wr.x = -wr.len - 180 - Math.random() * 240; wr.y = h * (0.14 + Math.random() * 0.36); }
          const grad = ctx.createLinearGradient(wr.x - wr.len, wr.y, wr.x, wr.y);
          grad.addColorStop(0, 'rgba(255,255,255,0)'); grad.addColorStop(0.55, `rgba(255,255,255,${wr.a})`); grad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.beginPath();
          for (let s = 0; s <= 18; s++) {
            const frac = s / 18, px = wr.x - wr.len * (1 - frac), py = wr.y + Math.sin(frac * Math.PI * 2 + wr.phase) * wr.amp;
            if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = grad; ctx.lineWidth = 1.4; ctx.stroke();
        }

        for (const dr of droplets) {
          if (dr.wait > 0) { dr.wait -= 1; continue; }
          dr.y += dr.speed; dr.speed += 0.09;
          if (dr.y >= basinY) {
            ripples.push({ r: 3, maxR: maxBasinR }); if (ripples.length > 5) ripples.shift();
            dr.y = h * 0.68; dr.speed = 1.9; dr.wait = 110 + Math.floor(Math.random() * 90);
          } else {
            ctx.beginPath(); ctx.ellipse(basinX, dr.y, 1.4, 4.2, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(230,249,255,0.75)'; ctx.fill();
          }
        }

        for (const bk of bokeh) {
          bk.phase += 0.015; bk.x += bk.vx; bk.y += bk.vy;
          if (bk.y < -bk.r) { bk.y = h + bk.r; bk.x = Math.random() * w; }
          if (bk.x > w + bk.r) bk.x = -bk.r; if (bk.x < -bk.r) bk.x = w + bk.r;
          const bGrad = ctx.createRadialGradient(bk.x, bk.y, 2, bk.x, bk.y, bk.r);
          bGrad.addColorStop(0, `rgba(255,250,224,${(bk.a * (0.65 + 0.35 * Math.sin(bk.phase))).toFixed(3)})`);
          bGrad.addColorStop(1, 'rgba(255,250,224,0)');
          ctx.beginPath(); ctx.arc(bk.x, bk.y, bk.r, 0, Math.PI * 2); ctx.fillStyle = bGrad; ctx.fill();
        }

        for (let i = clickBursts.length - 1; i >= 0; i--) {
          const cb = clickBursts[i];
          cb.x += cb.vx; cb.y += cb.vy; cb.vx *= 0.96; cb.vy *= 0.96; cb.life -= 0.025;
          if (cb.life <= 0) { clickBursts.splice(i, 1); continue; }
          ctx.beginPath(); ctx.arc(cb.x, cb.y, cb.r * cb.life, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,252,225,${(cb.life * 0.9).toFixed(3)})`; ctx.fill();
        }

        requestAnimationFrame(tick);
      }
      tick();
    }

    function initHeroParallax() {
      const hero = document.getElementById('home'), bg = document.getElementById('heroBgWrap');
      hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        bg.style.transform = `translate3d(${-(e.clientX / rect.width - 0.5) * 14}px, ${-(e.clientY / rect.height - 0.5) * 10}px, 0)`;
      });
      hero.addEventListener('mouseleave', () => { bg.style.transform = 'translate3d(0,0,0)'; });
    }

    // ==================== MODAL & TOAST ====================
    function openDetailModal(key) {
      const item = BUILD_DETAILS[key];
      if (!item) return;
      document.getElementById('detailContent').innerHTML = `
        <span class="text-xs font-medium uppercase tracking-wider text-neutral-500">${item.badge}</span>
        <h3 class="font-serif text-3xl mt-1 pr-6">${item.title}</h3>
        <ul class="mt-4 space-y-2.5 text-sm text-neutral-700 leading-relaxed">
          ${item.bullets.map((b) => `<li class="flex gap-2.5"><span class="mt-2 w-1.5 h-1.5 rounded-full bg-[#171717] shrink-0"></span><span>${b}</span></li>`).join('')}
        </ul>`;
      const modal = document.getElementById('detailModal');
      modal.classList.remove('hidden'); modal.classList.add('flex');
    }
    function closeDetailModal() {
      const modal = document.getElementById('detailModal');
      modal.classList.add('hidden'); modal.classList.remove('flex');
    }

    let toastTimer = null;
    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.remove('translate-y-16', 'opacity-0');
      t.classList.add('translate-y-0', 'opacity-100');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { t.classList.add('translate-y-16', 'opacity-0'); t.classList.remove('translate-y-0', 'opacity-100'); }, 2400);
    }

    function copyEmail() {
      const email = 'brajinbrajin10@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => showToast('Copied: ' + email)).catch(() => fallbackCopy(email));
      } else fallbackCopy(email);
    }
    function fallbackCopy(val) {
      const ta = document.createElement('textarea'); ta.value = val; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showToast('Copied: ' + val); } catch (e) { showToast(val); }
      document.body.removeChild(ta);
    }

    // ==================== BOOTSTRAP ====================
    document.addEventListener('DOMContentLoaded', () => {
      lucide.createIcons();
      buildMosaic('heroMosaic', false);
      buildMosaic('footerMosaic', true);
      initAmbientMotes();
      initHeroParallax();
      playNotificationFeed();
      renderWorkspaceApp('overview');
      renderCarousel(0);

      // Adaptive sticky header
      const header = document.getElementById('siteHeader');
      window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > window.innerHeight * 0.72);
      });

      // Dock switcher
      document.querySelectorAll('.dock-btn').forEach((btn) => {
        btn.addEventListener('click', () => renderWorkspaceApp(btn.dataset.app));
      });

      // Workspace chat
      document.querySelectorAll('[data-quick-ask]').forEach((btn) => {
        btn.addEventListener('click', () => appendWorkspaceReply(btn.textContent));
      });
      document.getElementById('workspaceChatForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = document.getElementById('workspaceChatInput');
        if (!inp.value.trim()) return;
        appendWorkspaceReply(inp.value.trim());
        inp.value = '';
      });

      // 3-step expanding accordion
      document.querySelectorAll('.step-panel').forEach((panel) => {
        panel.addEventListener('click', () => {
          document.querySelectorAll('.step-panel').forEach((p) => {
            const isTarget = p === panel;
            p.classList.toggle('expanded', isTarget);
            const badge = p.querySelector('span');
            if (badge) {
              badge.className = isTarget
                ? 'inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#171717] text-xs font-semibold shadow-sm'
                : 'inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/35 backdrop-blur-md text-white text-xs font-semibold';
            }
          });
        });
      });

      // Carousel controls
      document.querySelectorAll('.slide-tab').forEach((t) => t.addEventListener('click', () => renderCarousel(Number(t.dataset.slide))));
      document.getElementById('prevSlideBtn').addEventListener('click', () => renderCarousel(currentSlide - 1));
      document.getElementById('nextSlideBtn').addEventListener('click', () => renderCarousel(currentSlide + 1));

      // Misc buttons
      document.getElementById('replayFeedBtn').addEventListener('click', playNotificationFeed);
      document.getElementById('ctaCopyEmailBtn').addEventListener('click', copyEmail);
      document.querySelectorAll('[data-build]').forEach((el) => el.addEventListener('click', () => openDetailModal(el.dataset.build)));
      document.getElementById('closeDetailBtn').addEventListener('click', closeDetailModal);
      document.getElementById('detailModal').addEventListener('click', (e) => { if (e.target.id === 'detailModal') closeDetailModal(); });

      const mobileMenu = document.getElementById('mobileMenu');
      document.getElementById('mobileMenuBtn').addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
      document.querySelectorAll('.mobile-link').forEach((a) => a.addEventListener('click', () => mobileMenu.classList.add('hidden')));
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDetailModal(); });

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
      }, { threshold: 0.1 });
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    });
