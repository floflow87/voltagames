/* ==========================================================================
   Volta Games — interactions du site
   Données des jeux → rendu (hero, catalogue, fiches, projets), puis motion.
   Aucun framework, aucune dépendance.
   ========================================================================== */
(() => {
  'use strict';

  const RM = document.documentElement.classList.contains('rm');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const G = 'assets/games/';

  /* ───────────────────────── Données ───────────────────────── */
  const GAMES = [
    {
      id: 'bastion',
      title: 'Kyridril - The Last Bastion',
      short: 'The Last Bastion',
      universe: 'kyridril',
      status: 'live',
      badge: { cls: 'pill-beta', text: 'Bêta ouverte' },
      genre: 'Tower defense 3D',
      accent: '#e6b450',
      logo: G + 'bastion/logo.webp',
      playLogoW: '96%',
      key: G + 'bastion/key.webp',
      thumb: G + 'bastion/key.webp',
      tagline: 'Tenez la citadelle de Kyridril pendant cent vagues.',
      pitch:
        "Les hordes déferlent sur le royaume. Bâtissez murailles et tours, levez vos champions, menez Anador au combat et tenez la dernière citadelle jusqu'à la vague finale.",
      features: [
        '100 vagues, des boss tous les dix assauts',
        'Mode Histoire narratif (ouvriers, économie de guerre) et Mode Vagues arcade',
        'Anador, héros jouable qui monte en niveau',
        'Brouillard de guerre, éclaireurs, artefacts et runes',
      ],
      facts: [
        ['Genre', 'Tower defense'],
        ['Moteur', 'Three.js'],
        ['Statut', 'Bêta ouverte'],
        ['Prix', 'Gratuit'],
      ],
      platforms: ['Navigateur', 'PWA', 'Windows bientôt'],
      play: 'https://play.kyridril.com',
      site: 'https://kyridril.com',
      gallery: ['jeu-bataille', 'boss-golem', 'assaut', 'citadelle-nuit', 'boss-reine', 'royaume'].map(
        (n) => G + 'bastion/' + n + '.webp',
      ),
      layout: 'wide',
    },
    {
      id: 'erynd',
      title: 'Kyridril - Erynd Var',
      short: 'Erynd Var',
      universe: 'kyridril',
      status: 'live',
      badge: { cls: 'pill-live', text: 'Disponible · Gratuit' },
      genre: 'Hack-and-slash mobile',
      accent: '#b765ff',
      logo: G + 'erynd/logo.webp',
      playLogoW: '67.3%',
      playLogoY: '3.4%',
      key: G + 'erynd/key.webp',
      thumb: G + 'erynd/key.webp',
      tagline: 'Cinquante arènes. Cinq seigneurs. Un capitaine qui marche encore.',
      pitch:
        "Le vieux chevalier Erynd Var reprend l'épée et la route. Chaque matin il repart sur la Marche, chaque soir il revient au camp, au coin du feu, pour forger la suite.",
      features: [
        '5 chapitres, 50 arènes nommées, 5 boss à plusieurs phases',
        'Roulade ou bouclier, parade parfaite et tirs renvoyés',
        '3 pouvoirs et 16 bénédictions qui se cumulent',
        'Le camp : atelier de Valeor, Sanctuaire, énergie',
      ],
      facts: [
        ['Genre', 'Hack-and-slash'],
        ['Format', 'Parties de quelques minutes'],
        ['Statut', 'Disponible'],
        ['Prix', 'Gratuit'],
      ],
      platforms: ['Mobile', 'Tablette', 'Navigateur'],
      play: 'https://floflow87.github.io/Kyridril-Erynd-Var/',
      site: 'https://floflow87.github.io/Kyridril-Erynd-Var/decouvrir/',
      gallery: ['arene-foret', 'camp-foret', 'boss-30', 'camp-lave', 'atelier', 'sanctuaire'].map(
        (n) => G + 'erynd/' + n + '.webp',
      ),
      layout: 'tall',
    },
    {
      id: 'rewind',
      title: 'The Last Rewind',
      short: 'The Last Rewind',
      universe: 'ashes',
      status: 'live',
      badge: { cls: 'pill-dev', text: 'Démo jouable' },
      genre: "Beat'em up coop 1-4 joueurs",
      accent: '#3de0d0',
      wordmark: ['The Last ', 'Rewind', 'The Lost of Ashes City'],
      tlrLogo: true,
      key: G + 'rewind/key.webp',
      playPos: '46% center',
      thumb: G + 'rewind/key.webp',
      tagline: 'Des légendes arrachées à leur époque, une ville prisonnière du temps.',
      pitch:
        "Une Déchirure a fracturé le temps. Les Égarés traversent Ashes City, Strate après Strate, à coups de poing, de sabre et de fusil à pompe, pour rentrer chez eux.",
      features: [
        "Coop locale jusqu'à 4 joueurs",
        '6 Égarés jouables, 6 Strates et leurs factions',
        'Jongles, coups chargés, supers et Ultras cinématiques',
        'Histoire, Arcade, Boss Rush, Duel et Dojo',
      ],
      facts: [
        ['Genre', "Beat'em up"],
        ['Moteur', 'Godot 4'],
        ['Statut', 'En développement'],
        ['Joueurs', '1 à 4'],
      ],
      platforms: ['Navigateur', 'PC', 'Manette'],
      play: 'https://play.thelastrewind.com',
      site: 'https://www.thelastrewind.com',
      gallery: ['ashes-combo', 'boss-moignon', 'ashes-blast', 'ashes-sunset', 'ashes-duo', 'ashes-fence'].map(
        (n) => G + 'rewind/' + n + '.webp',
      ),
      layout: 'half',
    },
    {
      id: 'valemont-tps',
      title: 'Valemont Chronicles',
      short: 'Valemont Chronicles',
      universe: 'kyridril',
      status: 'dev',
      badge: { cls: 'pill-dev', text: 'Préproduction' },
      genre: 'Action-RPG à la 3e personne',
      accent: '#ff7a2f',
      wordmark: ['Valemont ', 'Chronicles', 'Action-RPG · Kyridril'],
      canvas: 'wire',
      tagline: 'Une cité fortifiée de Kyridril, à hauteur de héros.',
      pitch: 'Un action-RPG en 3D à la troisième personne dans la cité de Valemont, sous Unreal Engine 5.',
      platforms: ['PC', 'Unreal Engine 5'],
      layout: 'half',
      anchor: '#valemont',
    },
  ];

  const PROJECTS = [
    {
      id: 'valemont-tps',
      canvas: 'wire',
      kicker: 'PC · Unreal Engine 5',
      title: 'Valemont Chronicles',
      pills: [
        ['pill-dev', 'Préproduction'],
        ['', 'Action-RPG · TPS'],
      ],
      pitch:
        "Un action-RPG à la troisième personne dans la cité de Valemont. La Haute-Citadelle se dresse déjà en volumes, la herse de la porte sud s'ouvre, le héros se bat, et le Quartier des Artisans se peuple.",
      facts: [
        ['Moteur', 'Unreal Engine 5'],
        ['Caméra', 'Troisième personne'],
        ['Citadelle', '828 volumes'],
        ['Population', '93 PNJ'],
      ],
      progress: 18,
      milestones: [
        ['done', 'Maquette de la Haute-Citadelle', 'Blockout'],
        ['done', 'Personnage, caméra, navigation', 'Jouable'],
        ['done', 'Combat de Kyridril & IA des PNJ', 'Ronde, dégâts, mort'],
        ['now', 'Quartier des Artisans', 'Marché, ateliers, foule'],
        ['next', 'Les huit quartiers', 'À venir'],
      ],
      redacted: true,
    },
  ];

  /* ───────────────────────── Utilitaires ───────────────────────── */
  const el = (html) => {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  // The Last Rewind : le logo de thelastrewind.com (titre typographique, pas d'image).
  const wordmark = (g, tag = 'div') =>
    g.tlrLogo
      ? `<${tag} class="wordmark tlr-logo" role="img" aria-label="${esc(g.title)}"><span class="tlr-main">The Last <em>Rewind</em></span><span class="tlr-sub">The Lost of Ashes City</span></${tag}>`
      : `<${tag} class="wordmark" style="--accent:${g.accent}">${esc(g.wordmark[0])}<em>${esc(
      g.wordmark[1],
    )}</em><small>${esc(g.wordmark[2])}</small></${tag}>`;
  const brand = (g, cls) =>
    g.logo ? `<img class="${cls}" src="${g.logo}" alt="${esc(g.title)}" />` : wordmark(g);
  const pill = (cls, text, dot = true) =>
    `<span class="pill ${cls}">${dot ? '<i class="pill-dot"></i>' : ''}${esc(text)}</span>`;

  /* ───────────────────────── Hero ───────────────────────── */
  function initHero() {
    const slidesBox = $('#heroSlides');
    const copyBox = $('#heroCopy');
    const tabsBox = $('#heroTabs');
    const hero = $('#hero');
    const featured = [GAMES[2], GAMES[1], GAMES[0], GAMES[3]];
    const DUR = 7000;
    hero.style.setProperty('--dur', DUR + 'ms');

    featured.forEach((g, i) => {
      const slide = el(`<div class="hero-slide${i === 0 ? ' on' : ''}"></div>`);
      if (g.key) {
        slide.append(
          el(`<img src="${g.key}" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />`),
        );
      } else {
        const c = document.createElement('canvas');
        c.dataset.pixel = g.canvas;
        slide.append(c);
      }
      slidesBox.append(slide);

      const live = g.status === 'live';
      const actions = live
        ? `<a class="btn btn-volt" href="${g.play}" target="_blank" rel="noopener">Jouer gratuitement <b>→</b></a>
           <button class="btn btn-ghost" data-open="${g.id}">Découvrir le jeu</button>`
        : `<a class="btn btn-amber" href="#valemont">Suivre le chantier <b>→</b></a>`;
      copyBox.append(
        el(`<div class="hero-item${i === 0 ? ' on' : ''}">
          <div class="hero-badges">${pill(g.badge.cls, g.badge.text)}${pill('', g.genre, false)}</div>
          ${g.logo ? `<img class="hero-logo" src="${g.logo}" alt="${esc(g.title)}" />` : `<p>${wordmark(g, 'span')}</p>`}
          <p class="hero-pitch">${esc(g.tagline)}</p>
          <div class="hero-actions">${actions}</div>
        </div>`),
      );

      tabsBox.append(
        el(`<button class="hero-tab" role="tab" aria-selected="${i === 0}" data-i="${i}">
          ${g.thumb ? `<img src="${g.thumb}" alt="" loading="lazy" />` : '<span class="tab-thumb"></span>'}
          <div><b>${esc(g.short)}</b><span>${esc(g.badge.text)}</span></div>
          <i></i>
        </button>`),
      );
    });

    const slides = $$('.hero-slide', slidesBox);
    const items = $$('.hero-item', copyBox);
    const tabs = $$('.hero-tab', tabsBox);
    let cur = 0;
    let timer;

    function go(n) {
      cur = (n + featured.length) % featured.length;
      slides.forEach((s, i) => s.classList.toggle('on', i === cur));
      items.forEach((s, i) => s.classList.toggle('on', i === cur));
      tabs.forEach((t, i) => {
        t.setAttribute('aria-selected', i === cur);
        const bar = $('i', t);
        bar.style.animation = 'none';
        void bar.offsetWidth;
        bar.style.animation = '';
      });
      schedule();
    }
    function schedule() {
      clearTimeout(timer);
      if (RM) return;
      timer = setTimeout(() => !hero.classList.contains('paused') && go(cur + 1), DUR);
    }
    tabs.forEach((t) => t.addEventListener('click', () => go(+t.dataset.i)));
    hero.addEventListener('mouseenter', () => hero.classList.add('paused'));
    hero.addEventListener('mouseleave', () => {
      hero.classList.remove('paused');
      go(cur); // relance le minuteur et la barre
    });
    document.addEventListener('visibilitychange', () => (document.hidden ? clearTimeout(timer) : schedule()));
    // Balayage tactile
    let sx = null;
    hero.addEventListener('touchstart', (e) => (sx = e.touches[0].clientX), { passive: true });
    hero.addEventListener('touchend', (e) => {
      if (sx == null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
      sx = null;
    });
    // Parallaxe à la souris
    if (!RM && matchMedia('(hover:hover)').matches) {
      hero.addEventListener('mousemove', (e) => {
        const x = (e.clientX / innerWidth - 0.5) * -24;
        const y = (e.clientY / innerHeight - 0.5) * -16;
        slidesBox.style.setProperty('--px', x + 'px');
        slidesBox.style.setProperty('--py', y + 'px');
      });
    }
    schedule();
  }

  /* ───────────────────────── Catalogue ───────────────────────── */
  function initGrid() {
    const grid = $('#grid');
    GAMES.forEach((g) => {
      const media = g.key
        ? `<img src="${g.key}" alt="" loading="lazy" />`
        : `<canvas data-pixel="${g.canvas}"></canvas>`;
      const card = el(`<button class="card ${g.layout}" style="--accent:${g.accent}"
          data-status="${g.status}" data-universe="${g.universe}" data-open="${g.id}" aria-label="${esc(g.title)} : ${esc(g.genre)}">
        <div class="card-media">${media}</div>
        <div class="card-top">${pill(g.badge.cls, g.badge.text)}</div>
        <div class="card-body">
          ${brand(g, 'card-logo')}
          <p class="card-genre">${esc(g.genre)}</p>
          <p class="card-tag">${esc(g.tagline)}</p>
          <div class="card-foot">
            <div class="platforms">${g.platforms.map((p) => `<span>${esc(p)}</span>`).join('')}</div>
            <span class="card-cta" aria-hidden="true">→</span>
          </div>
        </div>
      </button>`);
      grid.append(card);
    });
    $$('canvas[data-pixel]', grid).forEach((c) => {
      c.style.cssText = 'width:100%;height:100%;display:block';
    });

    const count = (f) => GAMES.filter(f).length;
    $('#countAll').textContent = GAMES.length;
    $('#countLive').textContent = count((g) => g.status === 'live');
    $('#countDev').textContent = count((g) => g.status === 'dev');

    $$('.chip').forEach((chip) =>
      chip.addEventListener('click', () => {
        $$('.chip').forEach((c) => c.classList.toggle('is-on', c === chip));
        const f = chip.dataset.filter;
        $$('.card', grid).forEach((card) => {
          const show =
            f === 'all' ||
            card.dataset.status === f ||
            (f === 'kyridril' && card.dataset.universe === 'kyridril');
          if (show && card.classList.contains('hidden')) {
            card.classList.remove('hidden');
            card.animate?.(
              [
                { opacity: 0, transform: 'translateY(30px) scale(.97)' },
                { opacity: 1, transform: 'none' },
              ],
              { duration: RM ? 1 : 600, easing: 'cubic-bezier(.22,1,.36,1)' },
            );
          } else if (!show) card.classList.add('hidden');
        });
      }),
    );

    // Inclinaison + reflet qui suit la souris
    if (!RM && matchMedia('(hover:hover)').matches) {
      $$('.card', grid).forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          card.style.setProperty('--rx', (0.5 - y) * 7 + 'deg');
          card.style.setProperty('--ry', (x - 0.5) * 9 + 'deg');
          card.style.setProperty('--mx', x * 100 + '%');
          card.style.setProperty('--my', y * 100 + '%');
        });
        card.addEventListener('mouseleave', () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        });
      });
    }
  }

  /* ───────────────────────── Fiche de jeu ───────────────────────── */
  function initSheet() {
    const dlg = $('#sheet');
    const box = $('#sheetIn');
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-open]');
      if (!t) return;
      const g = GAMES.find((x) => x.id === t.dataset.open);
      if (!g) return;
      if (g.anchor) {
        e.preventDefault();
        $(g.anchor).scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
        return;
      }
      box.innerHTML = `
        <div class="sheet-hero" style="--accent:${g.accent}">
          <img src="${g.key}" alt="" />
          ${g.logo ? `<img class="sheet-logo" src="${g.logo}" alt="" />` : wordmark(g)}
          <button class="sheet-close" aria-label="Fermer">✕</button>
        </div>
        <div class="sheet-body" style="--accent:${g.accent}">
          <div>
            <div class="hero-badges">${pill(g.badge.cls, g.badge.text)}${pill('', g.genre, false)}</div>
            <h2 id="sheetTitle">${esc(g.title)}</h2>
            <p>${esc(g.pitch)}</p>
            <ul class="feat">${g.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
            <div class="sheet-actions">
              <a class="btn btn-volt" href="${g.play}" target="_blank" rel="noopener">Jouer maintenant <b>→</b></a>
              <a class="btn btn-ghost" href="${g.site}" target="_blank" rel="noopener">Site officiel ↗</a>
            </div>
          </div>
          <div>
            <dl class="facts">${g.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
            <div class="platforms" style="margin-top:16px">${g.platforms.map((p) => `<span>${esc(p)}</span>`).join('')}</div>
          </div>
        </div>
        <div class="gallery">${g.gallery.map((src) => `<img src="${src}" alt="" loading="lazy" />`).join('')}</div>`;
      dlg.showModal();
      document.body.classList.add('locked');
      $('.sheet-close', box).focus();
    });
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg || e.target.closest('.sheet-close')) dlg.close();
    });
    dlg.addEventListener('close', () => document.body.classList.remove('locked'));
  }

  /* ───────────────────────── Projets Valemont ───────────────────────── */
  function initProjects() {
    const box = $('#projects');
    PROJECTS.forEach((p, i) => {
      const hudLeft = 'VLM-3D · UE5 blockout';
      box.append(
        el(`<article class="project reveal" id="${p.id}">
        <div class="project-visual">
          <canvas data-pixel="${p.canvas}" aria-label="Visuel animé de ${esc(p.title)}" role="img"></canvas>
          <i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>
          <div class="hud">
            <div class="hud-row"><span class="rec">Atelier</span><span>${hudLeft}</span></div>
            <div class="hud-row"><span>Valemont · Kyridril</span><span data-clock>--:--:--</span></div>
          </div>
        </div>
        <div class="project-body">
          <div class="project-kicker">${p.pills.map(([c, t]) => pill(c, t, !!c)).join('')}</div>
          <h3><span>${esc(p.kicker)}</span>${esc(p.title)}</h3>
          <p class="project-pitch">${esc(p.pitch)}</p>
          <dl class="facts">${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          <div class="progress">
            <div class="progress-head"><span>Avancement estimé</span><b data-pct="${p.progress}">0%</b></div>
            <div class="bar"><i data-w="${p.progress}"></i></div>
          </div>
          <ol class="milestones">${p.milestones
            .map(([s, t, n]) => `<li class="${s}"><span>${esc(t)}</span><em>${esc(n)}</em></li>`)
            .join('')}</ol>
          ${
            p.shot
              ? `<figure class="devshot"><img src="${p.shot.src}" alt="Capture du prototype de Chronicles of Valemont" loading="lazy" /><figcaption>${esc(p.shot.cap)}</figcaption></figure>`
              : `<p class="redacted" tabindex="0">Dossier confidentiel · plateformes : <mark>à annoncer</mark> · date de sortie : <mark>non annoncée</mark>. Survolez pour déclassifier.</p>`
          }
        </div>
      </article>`),
      );
      if (i) box.lastElementChild.classList.add('d1');
    });

    // Barres et pourcentages animés à l'apparition
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          io.unobserve(en.target);
          const bar = $('.bar i', en.target);
          const pct = $('[data-pct]', en.target);
          bar.style.width = bar.dataset.w + '%';
          countUp(pct, +pct.dataset.pct, '%', 1800);
        }),
      { threshold: 0.35 },
    );
    $$('.project', box).forEach((p) => io.observe(p));

    // Horloge du HUD
    const clocks = $$('[data-clock]');
    const tick = () => {
      const d = new Date();
      const s = [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, '0')).join(':');
      clocks.forEach((c) => (c.textContent = s));
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ───────────────────────── Pile d'images (studio) ───────────────────────── */
  function initStack() {
    const box = $('#indieStack');
    if (!box) return;
    let order = [...box.querySelectorAll('.stack-card')];
    const paint = () => order.forEach((c, i) => c.style.setProperty('--i', Math.min(i, 5)));
    paint();
    let busy = false;
    const next = () => {
      if (busy) return;
      busy = true;
      const top = order[0];
      top.classList.add('out');
      setTimeout(() => {
        order = [...order.slice(1), top];
        top.classList.remove('out');
        paint();
        busy = false;
      }, 650);
    };
    box.addEventListener('click', next);
    if (RM) return;
    let timer = setInterval(next, 3800);
    box.addEventListener('mouseenter', () => clearInterval(timer));
    box.addEventListener('mouseleave', () => (timer = setInterval(next, 3800)));
  }

  /* ───────────────────────── Appel final ───────────────────────── */
  function initPlayRow() {
    const row = $('#playRow');
    GAMES.filter((g) => g.status === 'live').forEach((g, i) => {
      row.append(
        el(`<a class="play-card reveal d${i}" href="${g.play}" target="_blank" rel="noopener" style="--accent:${g.accent};--pos:${g.playPos || 'center'};--logo-w:${g.playLogoW || '88%'};--logo-y:${g.playLogoY || '0px'}" aria-label="Jouer à ${esc(g.title)}">
          <img class="play-art" src="${g.key}" alt="" loading="lazy" />
          <div class="play-brand">${brand(g, 'play-logo')}</div>
          <span class="pill play-pill">${esc(g.genre)}<em aria-hidden="true">→</em></span>
        </a>`),
      );
    });
  }

  /* ───────────────────────── Motion générale ───────────────────────── */
  function countUp(node, to, suffix = '', dur = 1600) {
    if (RM) return (node.textContent = to + suffix);
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 4);
      node.textContent = Math.round(to * e) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function initReveal() {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    $$('.reveal').forEach((n) => io.observe(n));

    const cio = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          cio.unobserve(en.target);
          countUp(en.target, +en.target.dataset.count);
        }),
      { threshold: 0.6 },
    );
    $$('[data-count]').forEach((n) => cio.observe(n));
  }

  function initNav() {
    const nav = $('#nav');
    const burger = $('#burger');
    const drawer = $('#drawer');
    let lastY = scrollY;
    addEventListener(
      'scroll',
      () => {
        const y = scrollY;
        nav.classList.toggle('solid', y > 40);
        nav.classList.toggle('hide', y > lastY && y > 600 && drawer.hidden);
        lastY = y;
      },
      { passive: true },
    );
    const setOpen = (open) => {
      burger.setAttribute('aria-expanded', open);
      drawer.hidden = !open;
      document.body.classList.toggle('locked', open);
    };
    burger.addEventListener('click', () => setOpen(drawer.hidden));
    drawer.addEventListener('click', (e) => e.target.closest('a') && setOpen(false));
    addEventListener('keydown', (e) => e.key === 'Escape' && !drawer.hidden && setOpen(false));

    // Lien actif selon la section visible
    const links = $$('.nav-links a');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting)
            links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
        }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['jeux', 'valemont', 'univers', 'studio'].forEach((id) => io.observe($('#' + id)));
  }

  function initCursor() {
    const c = $('#cursor');
    if (RM || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    let x = innerWidth / 2,
      y = innerHeight / 2,
      cx = x,
      cy = y;
    addEventListener('mousemove', (e) => {
      x = e.clientX;
      y = e.clientY;
      c.classList.add('on');
      c.classList.toggle('big', !!e.target.closest('.card, .play-card, .world'));
    });
    document.addEventListener('mouseleave', () => c.classList.remove('on'));
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      c.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    };
    loop();
  }

  // Le manifeste s'allume mot à mot au défilement
  function initManifesto() {
    const m = $('#manifesto');
    const hot = new Set(['clic,', 'seconde', 'partout.', 'énergie', 'pure,']);
    m.innerHTML = m.textContent
      .trim()
      .split(/\s+/)
      .map((w) => `<span class="w${hot.has(w) ? ' h' : ''}">${esc(w)}</span>`)
      .join(' ');
    const words = $$('.w', m);
    if (RM) return words.forEach((w) => w.classList.add('lit'));
    const update = () => {
      const r = m.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
      const n = Math.round(k * words.length);
      words.forEach((w, i) => {
        w.classList.toggle('lit', i < n);
        w.classList.toggle('hot', i < n && w.classList.contains('h'));
      });
    };
    addEventListener('scroll', update, { passive: true });
    update();
  }

  function initLoader() {
    const L = $('#loader');
    if (RM) return L.classList.add('done');
    const num = $('#loaderNum');
    const t0 = performance.now();
    const DUR = 1300;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / DUR);
      num.textContent = String(Math.round(k * 100)).padStart(2, '0');
      if (k < 1) return requestAnimationFrame(step);
      L.classList.add('charged');
      setTimeout(() => L.classList.add('done'), 320);
    };
    requestAnimationFrame(step);
  }

  /* ───────────────────────── Visuels procéduraux ─────────────────────────
     Les deux jeux de Valemont n'ont pas encore d'art final : plutôt que des
     captures de prototype, deux scènes générées en direct.
       • pixel : la cité au crépuscule, en vrais pixels (fenêtres, lanternes, fumée)
       • wire  : la citadelle en fil de fer, caméra orbitale (blockout UE5)
  ------------------------------------------------------------------------- */
  function rng(seed) {
    return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  }

  function WireCitadel(canvas) {
    const ctx = canvas.getContext('2d');
    const boxes = [];
    const box = (x, z, w, d, h, y0 = 0) => boxes.push({ x, z, w, d, h, y0 });
    // Enceinte et tours (unités arbitraires)
    box(-6, -6, 12, 0.6, 2.4);
    box(-6, 5.4, 4.6, 0.6, 2.4);
    box(1.4, 5.4, 4.6, 0.6, 2.4);
    box(-6, -6, 0.6, 12, 2.4);
    box(5.4, -6, 0.6, 12, 2.4);
    [
      [-6.6, -6.6],
      [5, -6.6],
      [-6.6, 5],
      [5, 5],
    ].forEach(([x, z]) => box(x, z, 1.6, 1.6, 4));
    box(-1.4, 5, 0.8, 1.4, 3.4);
    box(0.6, 5, 0.8, 1.4, 3.4); // porte sud
    box(-2.5, -3.5, 5, 4, 4.5); // donjon
    box(-1, -2.5, 2, 2, 3, 4.5);
    box(-4.5, 1, 2, 2.5, 1.6);
    box(2.6, 1.2, 2, 2.2, 1.9);
    box(-4.6, -4.8, 1.6, 1.6, 2);
    let herse = 0;

    const proj = (p, cam, cw, ch) => {
      // rotation Y puis inclinaison X
      const ca = Math.cos(cam.a),
        sa = Math.sin(cam.a);
      let x = p[0] * ca - p[2] * sa;
      let z = p[0] * sa + p[2] * ca;
      let y = p[1] - 1.5;
      const ct = Math.cos(cam.t),
        st = Math.sin(cam.t);
      const y2 = y * ct + z * st;
      const z2 = -y * st + z * ct + cam.d;
      const f = Math.min(cw, ch * 1.5) * 0.95;
      return [cw / 2 + (x * f) / z2, ch * 0.58 - (y2 * f) / z2, z2];
    };

    function draw(t) {
      const cw = canvas.width,
        ch = canvas.height;
      ctx.fillStyle = '#07050c';
      ctx.fillRect(0, 0, cw, ch);
      const cam = { a: t / 7000, t: 0.48, d: 22 };
      const dpr = cw / canvas.clientWidth || 1;

      // Sol en grille
      ctx.lineWidth = 1 * dpr;
      for (let i = -10; i <= 10; i++) {
        ctx.strokeStyle = i === 0 ? 'rgba(124,60,255,.45)' : 'rgba(124,60,255,.16)';
        let a = proj([i, 0, -10], cam, cw, ch),
          bb = proj([i, 0, 10], cam, cw, ch);
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(bb[0], bb[1]);
        ctx.stroke();
        a = proj([-10, 0, i], cam, cw, ch);
        bb = proj([10, 0, i], cam, cw, ch);
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(bb[0], bb[1]);
        ctx.stroke();
      }

      // Herse qui monte et descend
      herse = (Math.sin(t / 1600) + 1) / 2;
      const all = boxes.concat([{ x: -0.6, z: 5.5, w: 1.2, d: 0.2, h: 2.4 * (1 - herse) + 0.05, y0: 2.4 * herse, herse: true }]);

      // Balayage de « scan » qui monte
      const scanY = ((t / 2500) % 1) * 9;
      all.forEach((bx) => {
        const { x, z, w, d, h, y0 } = bx;
        const P = [
          [x, y0, z],
          [x + w, y0, z],
          [x + w, y0, z + d],
          [x, y0, z + d],
          [x, y0 + h, z],
          [x + w, y0 + h, z],
          [x + w, y0 + h, z + d],
          [x, y0 + h, z + d],
        ].map((p) => proj(p, cam, cw, ch));
        const E = [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 0],
          [4, 5],
          [5, 6],
          [6, 7],
          [7, 4],
          [0, 4],
          [1, 5],
          [2, 6],
          [3, 7],
        ];
        // Faces du haut légèrement remplies
        ctx.fillStyle = bx.herse ? 'rgba(255,122,47,.25)' : 'rgba(255,181,71,.05)';
        ctx.beginPath();
        [4, 5, 6, 7].forEach((k, i) => (i ? ctx.lineTo(P[k][0], P[k][1]) : ctx.moveTo(P[k][0], P[k][1])));
        ctx.fill();
        const lit = scanY > y0 && scanY < y0 + h + 0.4;
        ctx.strokeStyle = bx.herse ? '#ff7a2f' : lit ? 'rgba(255,225,160,.95)' : 'rgba(255,181,71,.6)';
        ctx.lineWidth = (lit ? 1.6 : 1.1) * dpr;
        ctx.beginPath();
        E.forEach(([i, j]) => {
          ctx.moveTo(P[i][0], P[i][1]);
          ctx.lineTo(P[j][0], P[j][1]);
        });
        ctx.stroke();
      });

      // Le héros : une capsule qui fait sa ronde dans la cour
      const k = t / 2600;
      const hx = Math.cos(k) * 3.6,
        hz = 2.6 + Math.sin(k) * 1.2;
      const base = proj([hx, 0, hz], cam, cw, ch);
      const head = proj([hx, 1.1, hz], cam, cw, ch);
      ctx.strokeStyle = '#3de0d0';
      ctx.lineWidth = 2 * dpr;
      ctx.beginPath();
      ctx.moveTo(base[0], base[1]);
      ctx.lineTo(head[0], head[1]);
      ctx.stroke();
      ctx.fillStyle = '#3de0d0';
      ctx.beginPath();
      ctx.arc(head[0], head[1], 3.2 * dpr, 0, 7);
      ctx.fill();
      ctx.font = `${10 * dpr}px JetBrains Mono, monospace`;
      ctx.fillText('PLAYER_START', head[0] + 8 * dpr, head[1] - 4 * dpr);
      // Réticule de caméra « troisième personne »
      ctx.strokeStyle = 'rgba(61,224,208,.5)';
      ctx.lineWidth = 1 * dpr;
      ctx.beginPath();
      ctx.arc(head[0], head[1], 16 * dpr, 0, 7);
      ctx.stroke();
    }
    return { draw, fps: 40 };
  }

  function Sparks(canvas) {
    const ctx = canvas.getContext('2d');
    let ps = [];
    function draw() {
      const cw = canvas.width,
        ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);
      if (ps.length < 70 && Math.random() < 0.6)
        ps.push({ x: Math.random() * cw, y: ch + 10, v: 0.6 + Math.random() * 1.6, l: 0, s: Math.random() * 2 + 0.6, p: Math.random() * 6 });
      ps = ps.filter((p) => p.y > -10);
      ps.forEach((p) => {
        p.y -= p.v;
        p.x += Math.sin(p.l / 30 + p.p) * 0.5;
        p.l++;
        const a = Math.max(0, Math.min(1, p.y / ch)) * 0.8;
        ctx.fillStyle = `rgba(255,${150 + ((p.p * 20) | 0)},60,${a})`;
        ctx.fillRect(p.x, p.y, p.s, p.s);
      });
    }
    return { draw, fps: 40 };
  }

  // Une seule boucle pour toutes les scènes, chacune à sa cadence, en pause hors écran.
  function initScenes() {
    const scenes = [];
    const make = (c) => {
      const kind = c.dataset.pixel;
      const s = WireCitadel(c);
      return s;
    };
    $$('canvas[data-pixel]').forEach((c) => scenes.push({ c, s: make(c), vis: false, last: 0 }));
    const sp = $('#sparks');
    if (sp) scenes.push({ c: sp, s: Sparks(sp), vis: false, last: 0 });

    const fit = (c) => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(c.clientWidth * dpr));
      const h = Math.max(1, Math.round(c.clientHeight * dpr));
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }
    };
    const io = new IntersectionObserver((entries) =>
      entries.forEach((en) => {
        const sc = scenes.find((x) => x.c === en.target);
        if (sc) sc.vis = en.isIntersecting;
      }),
    );
    scenes.forEach((sc) => {
      fit(sc.c);
      io.observe(sc.c);
      sc.s.draw(0);
    });
    addEventListener('resize', () => scenes.forEach((sc) => fit(sc.c)));
    if (RM) return; // une image fixe suffit
    const loop = (t) => {
      scenes.forEach((sc) => {
        if (!sc.vis || t - sc.last < 1000 / sc.s.fps) return;
        sc.last = t;
        fit(sc.c);
        sc.s.draw(t);
      });
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ───────────────────────── Démarrage ───────────────────────── */
  initLoader();
  initHero();
  initGrid();
  initSheet();
  initProjects();
  initPlayRow();
  initStack();
  initNav();
  initReveal();
  initManifesto();
  initCursor();
  initScenes();
})();
