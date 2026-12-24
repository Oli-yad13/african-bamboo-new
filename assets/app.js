/* =====================================================================
   African Bamboo — Modular Application Logic (Zero Build Step)
   Loads copy from ./data/site-content.json and photo slots from
   ./data/media-slots.json, with persistent local overrides for testing.
   ===================================================================== */

const STORAGE_KEYS = {
  mediaOverrides: 'ab_media_overrides_v1',
  announcementDismissed: 'ab_cop32_bar_dismissed_v1'
};

let PHOTO_SLOTS = {};
let DEFAULT_PHOTO_SLOTS = {};
let DATA = {};
let mediaOverrides = {};
let peekCleanupFns = [];
let revealObserver = null;

function loadMediaOverrides() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.mediaOverrides);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveMediaOverrides() {
  try {
    localStorage.setItem(STORAGE_KEYS.mediaOverrides, JSON.stringify(mediaOverrides));
    return true;
  } catch {
    showToast('Storage full — applied for this session only');
    return false;
  }
}

function applySavedOverrides() {
  mediaOverrides = loadMediaOverrides();
  Object.entries(mediaOverrides).forEach(([key, url]) => {
    if (PHOTO_SLOTS[key] && typeof url === 'string' && url.trim()) {
      PHOTO_SLOTS[key].url = url.trim();
    }
  });
}

function escapeAttr(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}


// Fast lazy image HTML with immediate gradient backdrop & graceful zero-loop fallback
function imgHTML(slotKey, eager) {
  const s = PHOTO_SLOTS[slotKey] || PHOTO_SLOTS.hero_01;
  const loadAttr = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  const safeLabel = (s.label || 'Field Photo').replace(/"/g, '&quot;');
  const safeAlt = (s.alt || s.label).replace(/"/g, '&quot;');
  return `<img src="${s.url}" alt="${safeAlt}" data-slot="${slotKey}" class="doc-photo" ${loadAttr} decoding="async" onerror="handleImgError(this, '${safeLabel}')" />`;
}

function handleImgError(el, label) {
  if (el.dataset.failed) return;
  el.dataset.failed = '1';
  el.style.display = 'none';
  const parent = el.parentElement;
  if (parent && !parent.querySelector('.photo-fallback-plate')) {
    const plate = document.createElement('div');
    plate.className = 'photo-fallback-plate';
    plate.innerHTML = `<span style="opacity:0.65;margin-bottom:4px;">African Bamboo Archive</span><span style="font-size:11px;line-height:1.3;">${label}</span>`;
    parent.appendChild(plate);
  }
}

/* ================= Shared Components ================= */
function renderClosingCTA() {
  return `
    <section style="background:var(--linen);border-top:1px solid var(--rule);padding:clamp(72px,8vw,112px) 0;">
      <div class="ab-container" style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:32px;">
        <div style="max-width:680px;">
          <div class="font-mono-label" style="color:var(--umber);margin-bottom:14px;">Partner with us</div>
          <h2 style="font-size:clamp(30px,4.2vw,52px);font-weight:300;letter-spacing:-0.03em;line-height:1.08;margin:0 0 16px;">
            Want to build a <span class="font-serif-it">nature-based economy</span> with us?
          </h2>
          <p style="font-size:16px;color:var(--umber);margin:0;line-height:1.6;">
            Tell us who you are and what you are looking for, and the right person on our team will get back to you.
          </p>
        </div>
        <a href="#contact" class="btn-dark">Contact us →</a>
      </div>
    </section>
  `;
}

/* ================= State ================= */
let activeHeroIdx = 0;
let heroTimer = null;
let activeSpotIdx = 0;
let spotTimer = null;
let copTimer = null;
let announcementDismissed = false;
let pendingContactRole = null;
let hasHeroHeader = true;
let selectedTier = 'Partner';
let selectedRole = { label: 'Carbon buyer', team: 'Climate & Voluntary Carbon Desk' };
let mediaDrawerBuilt = false;

/* ================= Route Renderers ================= */
function renderHome() {
  return `
    <!-- 1. HERO (3 crossfading field photos) -->
    <section class="hero-section">
      ${DATA.heroSlides.map((s, i) => `
        <div class="hero-slide ${i === 0 ? 'active' : ''}" data-hero-slide="${i}">
          ${imgHTML(s.slot, i === 0)}
        </div>
      `).join('')}
      <div class="hero-scrim"></div>

      <div style="height:120px;"></div>
      <div class="ab-container" style="position:relative;z-index:2;padding-top:40px;padding-bottom:48px;">
        <div class="font-mono-label" style="color:rgba(245,244,239,0.78);margin-bottom:20px;">
          Eastern Afromontane Arc · Ethiopia · Netherlands
        </div>
        <h1 style="font-size:clamp(34px,5.4vw,68px);font-weight:300;letter-spacing:-0.032em;line-height:1.05;max-width:960px;margin:0 0 32px;">
          We build nature-based economies that create <span class="font-serif-it">higher-value markets</span> in the Eastern Afromontane Arc.
        </h1>
        <div style="display:flex;flex-wrap:wrap;gap:14px;">
          <a href="#approach" class="btn-primary">See our approach →</a>
          <a href="#contact" class="btn-ghost-light">Contact us</a>
        </div>
      </div>

      <div class="ab-container" style="position:relative;z-index:2;padding-bottom:28px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;border-top:1px solid rgba(245,244,239,0.16);padding-top:18px;">
        <div id="hero-caption" class="font-mono-label" style="color:rgba(245,244,239,0.8);">${DATA.heroSlides[0].caption}</div>
        <div style="display:flex;gap:8px;">
          ${DATA.heroSlides.map((s, i) => `
            <button type="button" class="hero-dot font-mono-label" data-hero-idx="${i}" style="padding:6px 12px;border-radius:9999px;border:1px solid rgba(245,244,239,${i === 0 ? '0.95' : '0.32'});background:${i === 0 ? 'rgba(245,244,239,0.18)' : 'transparent'};color:var(--paper);">
              ${s.num}
            </button>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- 2. OUR APPROACH PANEL -->
    <section style="background:var(--paper);padding:clamp(72px,8vw,116px) 0;border-bottom:1px solid var(--rule);">
      <div class="ab-container">
        <div style="max-width:860px;margin-bottom:52px;">
          <div class="font-mono-label" style="color:var(--umber);margin-bottom:14px;">Our approach</div>
          <h2 style="font-size:clamp(28px,3.6vw,44px);font-weight:300;letter-spacing:-0.025em;line-height:1.18;margin:0;">
            We build agroforestry-to-market value chains that integrate regenerative agroforestry, forest and soil carbon, biofertilizer and manufacturing technology into independently bankable pathways that together form a diversified, de-risked portfolio.
          </h2>
        </div>

        <div class="grid-2" style="align-items:start;">
          <div style="display:flex;flex-direction:column;">
            ${DATA.approach.map((a, i) => `
              <article class="home-ap-item" data-ap-idx="${i}" tabindex="0" style="padding:28px 0;border-top:1px solid var(--rule);cursor:pointer;transition:opacity 0.2s ease;">
                <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:10px;">
                  <h3 style="font-size:22px;font-weight:400;margin:0;letter-spacing:-0.015em;">
                    <span class="font-mono-label" style="color:var(--moss);margin-right:10px;">0${i + 1}</span>${a.title}
                  </h3>
                </div>
                <p style="font-size:14.5px;color:var(--umber);line-height:1.65;margin:0;">
                  <strong style="color:var(--ink);font-weight:500;">${a.solutionLabel}</strong> ${a.solutionParagraphs.join(' ')}
                </p>
              </article>
            `).join('')}
            <div style="padding-top:24px;border-top:1px solid var(--rule);">
              <a href="#approach" class="btn-dark">Learn more about our approach →</a>
            </div>
          </div>

          <div style="position:sticky;top:96px;">
            <div class="photo-frame" style="aspect-ratio:4/3;">
              ${DATA.approach.map((a, i) => `
                <div data-home-ap-img="${i}" style="position:absolute;inset:0;opacity:${i === 0 ? '1' : '0'};transition:opacity 0.55s ease;">
                  ${imgHTML(a.slot, false)}
                </div>
              `).join('')}
            </div>
            <div id="home-ap-cap" class="font-mono-label" style="color:var(--umber);margin-top:12px;">01 · ${DATA.approach[0].title}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. OUR SOLUTIONS (Tilted Pebble-Photo Peek-Card Carousel) -->
    <section class="peek-band">
      <div class="ab-container" style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:32px;">
        <div style="max-width:680px;">
          <div class="font-mono-label" style="color:rgba(245,244,239,0.72);margin-bottom:12px;">Our solutions</div>
          <h2 style="font-size:clamp(30px,4.4vw,52px);font-weight:300;letter-spacing:-0.03em;line-height:1.08;margin:0;">
            Three solutions, one <span class="font-serif-it">nature-based economy.</span>
          </h2>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span id="sol-peek-count" class="font-mono-label" style="margin-right:8px;opacity:0.8;">01 / 03</span>
          <button type="button" class="peek-nav-btn" data-peek-prev="sol-peek-track" aria-label="Previous solution">←</button>
          <button type="button" class="peek-nav-btn" data-peek-next="sol-peek-track" aria-label="Next solution">→</button>
        </div>
      </div>

      <div id="sol-peek-track" class="peek-track" tabindex="0" aria-label="Our solutions carousel">
        ${DATA.solutions.map((s, i) => `
          <article class="peek-card ${i % 3 === 0 ? 'tilt-a' : i % 3 === 1 ? 'tilt-b' : 'tilt-c'}">
            <div class="pebble-frame mask-${(i % 3) + 1}">
              ${imgHTML(s.slot, false)}
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div class="font-mono-label" style="color:var(--moss);">${s.code}</div>
              <h3 style="font-size:21px;font-weight:500;letter-spacing:-0.02em;line-height:1.2;margin:0;color:var(--moss-dark);">${s.title}</h3>
              <p style="font-size:13.5px;color:var(--umber);line-height:1.55;margin:0;">${s.shortIntro}</p>
              <a href="#solutions/${s.id}" class="btn-pill-moss" style="width:fit-content;margin-top:6px;">Explore →</a>
            </div>
          </article>
        `).join('')}
      </div>
      <div class="ab-container">
        <div style="height:2px;background:rgba(245,244,239,0.2);overflow:hidden;">
          <div id="sol-peek-bar" style="height:100%;width:33.3%;background:var(--ivory);transition:width 0.3s ease;"></div>
        </div>
      </div>
    </section>

    <!-- 4. OUR PROJECTS SPOTLIGHT CAROUSEL -->
    <section style="background:var(--paper);padding:clamp(72px,8vw,112px) 0;border-bottom:1px solid var(--rule);">
      <div class="ab-container">
        <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:40px;">
          <div style="max-width:680px;">
            <div class="font-mono-label" style="color:var(--umber);margin-bottom:12px;">Our projects</div>
            <h2 style="font-size:clamp(30px,4.2vw,52px);font-weight:300;letter-spacing:-0.03em;margin:0 0 14px;">Explore our projects.</h2>
            <p style="font-size:15.5px;color:var(--umber);line-height:1.65;margin:0;">
              Our projects put our three solutions to work across the Afromontane Arc, bringing smallholder farmers, local enterprises and partners together around clear, tracked targets, from planting to market.
            </p>
          </div>
          <a href="#projects" class="btn-dark">All our projects →</a>
        </div>

        <div id="spotlight-frame" class="photo-frame dark-frame" style="min-height:480px;padding:clamp(28px,4vw,52px);display:flex;flex-direction:column;justify-content:space-between;color:var(--paper);border-radius:16px;"></div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:20px;flex-wrap:wrap;">
          <div class="grid-3" style="gap:12px;flex:1;min-width:260px;">
            ${DATA.projects.map((p, i) => `
              <button type="button" class="spot-tab" data-spot-idx="${i}" style="display:flex;align-items:center;gap:12px;padding:10px;border:1px solid var(--rule);border-radius:10px;background:${i === 0 ? 'var(--linen)' : 'var(--paper)'};text-align:left;">
                <div class="photo-frame" style="width:62px;height:46px;flex-shrink:0;border-radius:6px;">${imgHTML(p.slot, false)}</div>
                <div style="min-width:0;">
                  <div class="font-mono-label" style="color:var(--moss);font-size:9.5px;">${p.code}</div>
                  <div style="font-size:13px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.title}</div>
                </div>
              </button>
            `).join('')}
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" id="spot-prev" aria-label="Previous project" style="width:42px;height:42px;border:1px solid var(--rule);border-radius:10px;background:var(--paper);">←</button>
            <button type="button" id="spot-next" aria-label="Next project" style="width:42px;height:42px;border:1px solid var(--rule);border-radius:10px;background:var(--paper);">→</button>
          </div>
        </div>
        <div style="height:2px;background:rgba(20,21,18,0.1);margin-top:14px;overflow:hidden;">
          <div id="spot-bar" style="height:100%;width:0%;background:var(--moss);transition:width 0.1s linear;"></div>
        </div>
      </div>
    </section>

    <!-- 5. THRYVE-STYLE PARTNER WITH US GATEWAY -->
    <section style="background:var(--paper);padding:clamp(64px,7vw,96px) 0;border-bottom:1px solid var(--rule);">
      <div class="ab-container">
        <div style="max-width:640px;margin-bottom:44px;">
          <div class="font-mono-label" style="color:var(--umber);margin-bottom:12px;">Partner with us</div>
          <h2 style="font-size:clamp(28px,3.8vw,46px);font-weight:300;letter-spacing:-0.03em;margin:0;">
            Three pathways into a <span class="font-serif-it">nature-based economy.</span>
          </h2>
        </div>
        <div class="grid-3" style="border-top:1px solid var(--rule);border-left:1px solid var(--rule);">
          <article style="padding:36px;border-right:1px solid var(--rule);border-bottom:1px solid var(--rule);display:flex;flex-direction:column;justify-content:space-between;gap:24px;">
            <div>
              <div class="font-mono-label" style="color:var(--moss);margin-bottom:12px;">01 · Carbon buyers</div>
              <h3 style="font-size:22px;font-weight:400;margin:0 0 12px;">High-integrity removals</h3>
              <p style="font-size:14px;color:var(--umber);line-height:1.65;margin:0;">Access Verra VM0047 (ARR) forest carbon and Isometric durable biochar removal credits built on digitized smallholder plots in Sidama and Oromia.</p>
            </div>
            <button type="button" onclick="goContactRole('Carbon buyer')" class="font-mono-label" style="padding:0 0 4px;border-bottom:1px solid var(--ink);width:fit-content;">Explore carbon offtake →</button>
          </article>
          <article style="padding:36px;border-right:1px solid var(--rule);border-bottom:1px solid var(--rule);display:flex;flex-direction:column;justify-content:space-between;gap:24px;">
            <div>
              <div class="font-mono-label" style="color:var(--moss);margin-bottom:12px;">02 · Development partners</div>
              <h3 style="font-size:22px;font-weight:400;margin:0 0 12px;">Community impact at scale</h3>
              <p style="font-size:14px;color:var(--umber);line-height:1.65;margin:0;">Co-build restoration, circular biofertilizer, and youth- and women-led MSME programs anchored by clear, tracked targets from planting to market.</p>
            </div>
            <button type="button" onclick="goContactRole('Development partner')" class="font-mono-label" style="padding:0 0 4px;border-bottom:1px solid var(--ink);width:fit-content;">Partner on programs →</button>
          </article>
          <article style="padding:36px;border-right:1px solid var(--rule);border-bottom:1px solid var(--rule);display:flex;flex-direction:column;justify-content:space-between;gap:24px;">
            <div>
              <div class="font-mono-label" style="color:var(--moss);margin-bottom:12px;">03 · Financiers</div>
              <h3 style="font-size:22px;font-weight:400;margin:0 0 12px;">De-risked green portfolio</h3>
              <p style="font-size:14px;color:var(--umber);line-height:1.65;margin:0;">Back independently bankable pathways integrating forest and soil carbon, affordable biofertilizer markets, and IP-backed composite manufacturing.</p>
            </div>
            <button type="button" onclick="goContactRole('Financier')" class="font-mono-label" style="padding:0 0 4px;border-bottom:1px solid var(--ink);width:fit-content;">Discuss investment →</button>
          </article>
        </div>
      </div>
    </section>

    <!-- 6. PARTNERS (All 31 incl. SECA) -->
    <section style="background:var(--paper);padding:clamp(72px,8vw,108px) 0;">
      <div class="ab-container">
        <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:36px;">
          <div>
            <div class="font-mono-label" style="color:var(--umber);margin-bottom:12px;">Backed by</div>
            <h2 style="font-size:clamp(30px,4vw,48px);font-weight:300;letter-spacing:-0.03em;margin:0;">Partners who looked closely.</h2>
          </div>
          <div id="partner-filters" style="display:flex;flex-wrap:wrap;gap:8px;">
            ${['All', 'Development & Finance', 'Research & Academic', 'Industry & Technology', 'Registries & Forestry'].map((c, i) => `
              <button type="button" class="partner-filter-btn font-mono-label" data-pcat="${c}" style="padding:7px 14px;border-radius:9999px;border:1px solid var(--rule);background:${i === 0 ? 'var(--ink)' : 'var(--paper)'};color:${i === 0 ? 'var(--paper)' : 'var(--ink)'};font-size:9.5px;">${c}</button>
            `).join('')}
          </div>
        </div>
        <div id="partner-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));border-top:1px solid var(--rule);border-left:1px solid var(--rule);"></div>
      </div>
    </section>

    ${renderClosingCTA()}
  `;
}

function renderApproach() {
  return `
    <section class="hero-section" style="min-height:60vh;">
      <div class="hero-slide active">${imgHTML('hero_02', true)}</div>
      <div class="hero-scrim"></div>
      <div style="height:110px;"></div>
      <div class="ab-container" style="position:relative;z-index:2;padding-top:36px;padding-bottom:64px;">
        <div class="font-mono-label" style="color:rgba(245,244,239,0.75);margin-bottom:14px;">Our Approach</div>
        <h1 style="font-size:clamp(30px,4.6vw,56px);font-weight:300;letter-spacing:-0.03em;line-height:1.1;max-width:960px;margin:0;">
          We build agroforestry-to-market value chains that integrate regenerative agroforestry, forest and soil carbon, biofertilizer and manufacturing technology into independently bankable pathways that together form a diversified, de-risked portfolio.
        </h1>
      </div>
    </section>

    ${DATA.approach.map((a, i) => `
      <section style="background:${i % 2 === 1 ? 'var(--linen)' : 'var(--paper)'};padding:clamp(64px,8vw,108px) 0;border-bottom:1px solid var(--rule);">
        <div class="ab-container grid-2" style="align-items:start;">
          <div style="position:sticky;top:96px;">
            <div class="photo-frame" style="aspect-ratio:4/3;border-radius:8px;">${imgHTML(a.slot, false)}</div>
            <div class="font-mono-label" style="color:var(--umber);margin-top:12px;">0${i + 1} · ${a.title}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:28px;">
            <div>
              <div class="font-mono-label" style="color:var(--moss);margin-bottom:8px;">Pathway 0${i + 1}</div>
              <h2 style="font-size:clamp(28px,3.6vw,44px);font-weight:300;letter-spacing:-0.025em;margin:0;">${a.title}</h2>
            </div>
            <div style="padding:24px;border:1px solid var(--rule);border-radius:10px;background:rgba(255,255,255,0.4);">
              <div class="font-mono-label" style="color:var(--clay);margin-bottom:10px;">Problem — ${a.problemTitle}</div>
              <p style="font-size:15px;color:var(--umber);line-height:1.7;margin:0;">${a.problemText}</p>
            </div>
            <div style="padding:24px;border-left:3px solid var(--moss);background:rgba(35,61,46,0.05);">
              <div class="font-mono-label" style="color:var(--moss);margin-bottom:10px;">Solution — ${a.solutionLabel}</div>
              ${a.solutionParagraphs.map(p => `<p style="font-size:15.5px;color:var(--ink);line-height:1.7;margin:0 0 12px;">${p}</p>`).join('')}
            </div>
            <a href="#solutions/${i + 1}" class="btn-dark" style="width:fit-content;">Explore Solution 0${i + 1} →</a>
          </div>
        </div>
      </section>
    `).join('')}

    <section style="background:var(--paper);padding:clamp(64px,7vw,96px) 0;">
      <div class="ab-container">
        <div style="max-width:900px;margin-bottom:40px;">
          <div class="font-mono-label" style="color:var(--umber);margin-bottom:12px;">Integrated Portfolio</div>
          <p style="font-size:clamp(20px,2.4vw,28px);font-weight:300;line-height:1.4;margin:0;">
            Our value chain integrates forest and soil carbon, biochar and low-carbon technology into independently bankable pathways for smallholder producers and anchor enterprises, together forming a diversified, de-risked investment portfolio.
          </p>
        </div>
        <div class="grid-4" style="border-top:1px solid var(--rule);border-left:1px solid var(--rule);">
          ${[
            ['01 · Forest Carbon', 'Verra VM0047 (ARR) native bamboo and indigenous tree integration.'],
            ['02 · Soil Carbon & Biochar', 'Isometric durable carbon removal from closed-loop pyrolysis.'],
            ['03 · Biofertilizer Market', 'Circular nutrient loop lowering input costs for highland farms.'],
            ['04 · Natural Fiber IP', 'Low-carbon engineered scrimber boards and licensing platform.']
          ].map(([t, d]) => `
            <div style="padding:28px;border-right:1px solid var(--rule);border-bottom:1px solid var(--rule);">
              <div class="font-mono-label" style="color:var(--moss);margin-bottom:10px;">${t}</div>
              <p style="font-size:14px;color:var(--umber);line-height:1.6;margin:0;">${d}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    ${renderClosingCTA()}
  `;
}

function renderSolution(id) {
  const s = DATA.solutions.find(x => x.id === Number(id)) || DATA.solutions[0];
  const bandClass = s.id === 1 ? '' : s.id === 2 ? 'olive' : 'charcoal';
  return `
    <section class="hero-section" style="min-height:60vh;">
      <div class="hero-slide active">${imgHTML(s.slot, true)}</div>
      <div class="hero-scrim"></div>
      <div style="height:110px;"></div>
      <div class="ab-container" style="position:relative;z-index:2;padding-top:36px;padding-bottom:64px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px;">
          ${DATA.solutions.map(tab => `
            <a href="#solutions/${tab.id}" class="font-mono-label" style="padding:7px 14px;border-radius:9999px;border:1px solid rgba(245,244,239,${tab.id === s.id ? '0.95' : '0.32'});background:${tab.id === s.id ? 'var(--paper)' : 'transparent'};color:${tab.id === s.id ? 'var(--ink)' : 'var(--paper)'};">${tab.code}</a>
          `).join('')}
        </div>
        <h1 style="font-size:clamp(32px,4.8vw,58px);font-weight:300;letter-spacing:-0.03em;line-height:1.08;max-width:860px;margin:0 0 20px;">${s.title}</h1>
        <p style="font-size:clamp(16px,1.8vw,19px);color:rgba(245,244,239,0.88);max-width:780px;line-height:1.65;margin:0;">${s.fullIntro}</p>
      </div>
    </section>

    ${s.benchmarks ? `
      <section style="background:var(--paper);padding:clamp(60px,7vw,92px) 0;border-bottom:1px solid var(--rule);">
        <div class="ab-container">
          <div class="font-mono-label" style="color:var(--umber);margin-bottom:10px;">Engineering Benchmarks</div>
          <h2 style="font-size:clamp(26px,3.2vw,40px);font-weight:300;margin:0 0 36px;">Validated low-carbon performance gains.</h2>
          <div class="grid-3" style="gap:20px;">
            ${s.benchmarks.map(b => `
              <div style="padding:24px;border:1px solid var(--rule);border-radius:12px;background:var(--ivory);">
                <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:6px;">
                  <span style="font-size:14px;font-weight:500;">${b.label}</span>
                  <span style="font-size:24px;font-weight:300;color:var(--moss);">${b.value}</span>
                </div>
                <div style="font-size:12.5px;color:var(--umber);margin-bottom:14px;">${b.note}</div>
                <div style="height:5px;border-radius:99px;background:rgba(20,21,18,0.1);overflow:hidden;">
                  <div style="height:100%;width:${b.pct}%;background:var(--moss);"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    ` : ''}

    <!-- Delivery Mechanisms Tilted Peek-Card Carousel -->
    <section class="peek-band ${bandClass}">
      <div class="ab-container" style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:28px;">
        <div>
          <div class="font-mono-label" style="color:rgba(245,244,239,0.72);margin-bottom:10px;">${s.code}</div>
          <h2 style="font-size:clamp(28px,4vw,46px);font-weight:300;letter-spacing:-0.025em;margin:0;">Our Delivery Mechanisms</h2>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span id="dm-peek-count" class="font-mono-label" style="margin-right:8px;opacity:0.8;">01 / 0${s.mechanisms.length}</span>
          <button type="button" class="peek-nav-btn" data-peek-prev="dm-peek-track" aria-label="Previous step">←</button>
          <button type="button" class="peek-nav-btn" data-peek-next="dm-peek-track" aria-label="Next step">→</button>
        </div>
      </div>

      <div id="dm-peek-track" class="peek-track" tabindex="0" aria-label="Delivery mechanisms carousel">
        ${s.mechanisms.map((m, i) => `
          <article class="peek-card ${i % 3 === 0 ? 'tilt-a' : i % 3 === 1 ? 'tilt-b' : 'tilt-c'}">
            <div class="pebble-frame mask-${(i % 3) + 1}">
              ${imgHTML(m.slot || s.slot, false)}
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <div class="font-mono-label" style="color:var(--moss);">Step 0${i + 1}</div>
              <h3 style="font-size:19px;font-weight:500;line-height:1.25;margin:0;color:var(--moss-dark);">${m.title}</h3>
              <p style="font-size:13.5px;color:var(--umber);line-height:1.55;margin:0;">${m.text}</p>
            </div>
          </article>
        `).join('')}
      </div>
      <div class="ab-container">
        <div style="height:2px;background:rgba(245,244,239,0.2);overflow:hidden;">
          <div id="dm-peek-bar" style="height:100%;width:${(100 / s.mechanisms.length).toFixed(1)}%;background:var(--ivory);transition:width 0.3s ease;"></div>
        </div>
      </div>
    </section>

    ${renderClosingCTA()}
  `;
}

function renderProjects() {
  return `
    <section style="background:var(--paper);padding:132px 0 56px;border-bottom:1px solid var(--rule);">
      <div class="ab-container">
        <div class="font-mono-label" style="color:var(--umber);margin-bottom:12px;">Our Projects · Eastern Afromontane Arc</div>
        <h1 style="font-size:clamp(34px,5vw,62px);font-weight:300;letter-spacing:-0.03em;line-height:1.05;max-width:860px;margin:0 0 18px;">
          Three flagship projects, from <span class="font-serif-it">planting to market.</span>
        </h1>
        <p style="font-size:16px;color:var(--umber);max-width:740px;line-height:1.65;margin:0;">
          Our projects put our three solutions to work across the Afromontane Arc, bringing smallholder farmers, local enterprises and partners together around clear, tracked targets, from planting to market.
        </p>
      </div>
    </section>

    <!-- Impact at Scale Strip -->
    <section style="background:var(--linen);padding:36px 0;border-bottom:1px solid var(--rule);">
      <div class="ab-container">
        <div class="font-mono-label" style="color:var(--moss);margin-bottom:16px;">Impact at scale (aggregate targets)</div>
        <div class="grid-4" style="gap:24px;">
          <div><div style="font-size:26px;font-weight:300;">x hectares restored</div><div class="font-mono-label" style="color:var(--umber);margin-top:4px;">Aggregate target</div></div>
          <div><div style="font-size:26px;font-weight:300;">x smallholder farmers</div><div class="font-mono-label" style="color:var(--umber);margin-top:4px;">~8,000 currently reached</div></div>
          <div><div style="font-size:26px;font-weight:300;">x tCO₂e</div><div class="font-mono-label" style="color:var(--umber);margin-top:4px;">Sequestered & removed</div></div>
          <div><div style="font-size:26px;font-weight:300;">x MSMEs</div><div class="font-mono-label" style="color:var(--umber);margin-top:4px;">400+ active in value chain</div></div>
        </div>
      </div>
    </section>

    <!-- Image-based clickable project cards (Varaha Earth reference) -->
    <section style="background:var(--paper);padding:clamp(60px,7vw,96px) 0;border-bottom:1px solid var(--rule);">
      <div class="ab-container" style="display:flex;flex-direction:column;gap:48px;">
        ${DATA.projects.map((p, idx) => `
          <article onclick="openProjectDrawer(${idx})" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:32px;padding:28px;border:1px solid var(--rule);border-radius:16px;background:var(--ivory);cursor:pointer;transition:border-color 0.2s ease;">
            <div class="photo-frame" style="aspect-ratio:16/10;border-radius:10px;">
              ${imgHTML(p.slot, idx === 0)}
            </div>
            <div style="display:flex;flex-direction:column;justify-content:center;gap:14px;">
              <div class="font-mono-label" style="color:var(--moss);">${p.code} · ${p.location}</div>
              <h2 style="font-size:clamp(26px,3vw,36px);font-weight:300;letter-spacing:-0.025em;margin:0;">${p.title}</h2>
              <p style="font-size:14.5px;color:var(--umber);line-height:1.65;margin:0;">${p.description}</p>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${p.chips.map(c => `<span class="font-mono-label" style="font-size:9.5px;padding:5px 10px;background:var(--linen);border:1px solid var(--rule);border-radius:6px;letter-spacing:0.06em;text-transform:none;">${c}</span>`).join('')}
                <span class="font-mono-label" style="font-size:9.5px;padding:5px 10px;background:rgba(35,61,46,0.1);color:var(--moss);border-radius:6px;letter-spacing:0.06em;text-transform:none;">${p.registry}</span>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:20px;padding:14px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);font-family:var(--font-mono);font-size:12px;">
                ${p.figures.map(f => `<div><div>${f}</div><div style="font-size:9.5px;color:var(--umber);text-transform:uppercase;margin-top:2px;">Tracked target</div></div>`).join('')}
              </div>
              <div class="font-mono-label" style="color:var(--ink);border-bottom:1px solid var(--ink);width:fit-content;padding-bottom:3px;">Inspect project dossier →</div>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <!-- Funding & Program Strip -->
    <section style="background:var(--linen);padding:48px 0;">
      <div class="ab-container" style="display:flex;flex-direction:column;gap:20px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
          <span class="font-mono-label" style="color:var(--umber);">Registries & Project Partners</span>
          <div style="display:flex;flex-wrap:wrap;gap:20px;font-size:14px;font-weight:500;">
            <span>Verra VM0047</span><span>Isometric</span><span>DEG</span><span>RVO (Impact Clusters)</span><span>P4G</span><span>SECA</span><span>Saint-Gobain</span>
          </div>
        </div>
        <div style="padding-top:18px;border-top:1px solid var(--rule);display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;">
          <span class="font-mono-label" style="color:var(--umber);">Funding & Program Support</span>
          <span class="font-mono-label" style="color:var(--umber);text-transform:none;letter-spacing:0.04em;">Project-level funder disclosures pending final confirmation.</span>
        </div>
      </div>
    </section>
  `;
}

function renderAbout() {
  return `
    <section class="hero-section" style="min-height:66vh;">
      <div class="hero-slide active">${imgHTML('about_landscape', true)}</div>
      <div class="hero-scrim"></div>
      <div style="height:110px;"></div>
      <div class="ab-container" style="position:relative;z-index:2;padding-top:40px;padding-bottom:64px;">
        <div class="font-mono-label" style="color:rgba(245,244,239,0.75);margin-bottom:14px;">About Us · Our Mission</div>
        <h1 style="font-size:clamp(30px,4.6vw,56px);font-weight:300;letter-spacing:-0.03em;line-height:1.08;max-width:940px;margin:0 0 22px;">
          The Afromontane Arc, with <span class="font-serif-it">4.2 million hectares</span> of native tree range, is one of Africa’s largest untapped opportunities and a coherent, high-impact investment thesis.
        </h1>
        <p style="font-size:17px;color:rgba(245,244,239,0.88);max-width:780px;line-height:1.6;margin:0 0 10px;">
          We are here to build four interconnected serviceable markets to create a diversified and de-risked revenue engine.
        </p>
        <p style="font-size:16px;color:rgba(245,244,239,0.78);max-width:780px;line-height:1.6;margin:0;">
          We envision thriving climate resilient economies driven by community-led operations, innovative low carbon technologies, productive and ecologically robust landscapes.
        </p>
      </div>
    </section>

    <!-- 4 Countries Strip -->
    <section style="background:var(--linen);padding:32px 0;border-bottom:1px solid var(--rule);">
      <div class="ab-container grid-4" style="gap:24px;">
        <div><div style="font-size:24px;font-weight:300;">Ethiopia (67%)</div><div class="font-mono-label" style="color:var(--umber);margin-top:4px;">4.2M ha native range</div></div>
        <div><div style="font-size:24px;font-weight:300;">Kenya</div><div class="font-mono-label" style="color:var(--umber);margin-top:4px;">Regional corridor</div></div>
        <div><div style="font-size:24px;font-weight:300;">Rwanda</div><div class="font-mono-label" style="color:var(--umber);margin-top:4px;">Regional corridor</div></div>
        <div><div style="font-size:24px;font-weight:300;">Tanzania</div><div class="font-mono-label" style="color:var(--umber);margin-top:4px;">Regional corridor</div></div>
      </div>
    </section>

    <!-- Our Story (All 6 paragraphs verbatim) -->
    <section style="background:var(--paper);padding:clamp(68px,8vw,108px) 0;border-bottom:1px solid var(--rule);">
      <div class="ab-container" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:48px;">
        <div style="max-width:260px;">
          <div class="font-mono-label" style="color:var(--umber);">Our Story · Since 2012</div>
          <div style="margin-top:24px;display:flex;flex-direction:column;gap:14px;">
            <div style="padding-top:12px;border-top:1px solid var(--rule);"><strong style="font-size:26px;font-weight:300;">~8,000</strong><div class="font-mono-label" style="color:var(--umber);">Smallholder farmers</div></div>
            <div style="padding-top:12px;border-top:1px solid var(--rule);"><strong style="font-size:26px;font-weight:300;">70</strong><div class="font-mono-label" style="color:var(--umber);">Cooperatives</div></div>
            <div style="padding-top:12px;border-top:1px solid var(--rule);"><strong style="font-size:26px;font-weight:300;">400+</strong><div class="font-mono-label" style="color:var(--umber);">Women- & youth-led MSMEs</div></div>
            <div style="padding-top:12px;border-top:1px solid var(--rule);"><strong style="font-size:26px;font-weight:300;">4,500+</strong><div class="font-mono-label" style="color:var(--umber);">Jobs created (50% women)</div></div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:20px;font-size:16px;color:rgba(20,21,18,0.88);line-height:1.72;max-width:740px;">
          <p style="margin:0;">Stretching across Ethiopia, Kenya, Rwanda, and Tanzania, the Afromontane Arc is one of the most underused natural resources in the world. Ethiopia alone holds 67% of it, a vast highland bamboo resource that has earned almost nothing for the communities who live right beside it.</p>
          <p style="margin:0;">When we started African Bamboo in 2012, we saw that the problem was never the bamboo. What was missing was everything around it: the technology to turn it into something valuable, the systems to manage the land well, and the community infrastructure to do it at scale.</p>
          <p style="margin:0;">So we set out to build those pieces, starting with the technology. We developed our own IP and manufacturing process to turn highland bamboo into high-performance structural materials that are stronger than tropical hardwood, pass European certification standards, and use 50% less energy than conventional alternatives. That commercial engine is what makes the rest of our work possible, because it creates real demand for the resource and lets our restoration and livelihood work pay for itself over time instead of depending on grants.</p>
          <p style="margin:0;">At the same time, we went to work on the land. Through agroforestry, we help smallholder farmers bring native bamboo and indigenous trees back into their crop and livestock systems, restoring the Eastern Afromontane biodiversity hotspot one plot at a time. This rebuilds soil health, protects watersheds, and slows the degradation of the highlands. Even the leftovers have value, because the residue from managing bamboo becomes biochar-based biofertilizer instead of being burned, which turns a waste problem into healthier soil, better harvests, and a new source of income.</p>
          <p style="margin:0;">Today, our work reaches about 8,000 smallholder farmers in 70 cooperatives across Oromia and Sidama, and half of them are women. More than 400 women- and youth-led businesses work at every step of our value chain, and together we have created over 4,500 jobs, half of them held by women.</p>
          <p style="margin:0;">We’re now ready to grow beyond Ethiopia and across the Afromontane Arc. That means more hectares under active care, deeper ownership by the communities we work with, and long-term partners, including carbon buyers, who want to move at the speed this landscape deserves.</p>
        </div>
      </div>
    </section>

    <!-- North to South Knowledge and Experience Exchange -->
    <section style="background:var(--linen);padding:clamp(64px,8vw,104px) 0;border-bottom:1px solid var(--rule);">
      <div class="ab-container grid-2" style="align-items:start;">
        <div class="photo-frame" style="aspect-ratio:4/5;border-radius:10px;">${imgHTML('about_exchange', false)}</div>
        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="font-mono-label" style="color:var(--moss);">North to South Knowledge and Experience Exchange</div>
          <h2 style="font-size:clamp(28px,3.6vw,44px);font-weight:300;letter-spacing:-0.025em;margin:0;">A decade of learning across borders.</h2>
          <p style="font-size:15px;color:var(--umber);line-height:1.7;margin:0;">Our team has been shaped by more than a decade of learning across borders. It started with an exchange that brought young researchers from the Global North to work alongside us in Ethiopia, and it has grown into the experienced, global team that runs our projects today.</p>
          <p style="font-size:15px;color:var(--umber);line-height:1.7;margin:0;">When we opened our pilot plant in Addis Ababa in 2013, we didn’t have all the answers. So, we did something unusual for a young Ethiopian company: we opened our doors to students and young researchers from universities in the Global North, and asked them to figure it out with us, side by side with our Ethiopian team, smallholder farmers, and local enterprises.</p>
          <div style="border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);">
            <div style="padding:18px 0;border-bottom:1px solid var(--rule);">
              <div class="font-mono-label" style="color:var(--moss);margin-bottom:4px;">University of Hamburg · PhD 2020</div>
              <h3 style="font-size:18px;font-weight:500;margin:0 0 6px;">Goran Schmidt</h3>
              <p style="font-size:14px;color:var(--umber);line-height:1.6;margin:0;">As a master’s student at the University of Hamburg, he spent his research testing Ethiopian highland bamboo: how strong it was, and how to turn it into a reliable raw material, and his work kept growing until it became a doctoral thesis in 2020 on industrialized bamboo in East Africa, and on the production process behind our scrimber composite.</p>
            </div>
            <div style="padding:18px 0;border-bottom:1px solid var(--rule);">
              <div class="font-mono-label" style="color:var(--moss);margin-bottom:4px;">University of British Columbia · Associate Engineer</div>
              <h3 style="font-size:18px;font-weight:500;margin:0 0 6px;">Felix Böck</h3>
              <p style="font-size:14px;color:var(--umber);line-height:1.6;margin:0;">Other researchers soon joined the exchange, including Felix Böck from the University of British Columbia, who worked with us as an associate engineer on manufacturing.</p>
            </div>
            <div style="padding:18px 0;">
              <div class="font-mono-label" style="color:var(--moss);margin-bottom:4px;">Germany · Market Research</div>
              <h3 style="font-size:18px;font-weight:500;margin:0 0 6px;">Hochschule Rosenheim</h3>
              <p style="font-size:14px;color:var(--umber);line-height:1.6;margin:0;">A team at Hochschule Rosenheim in Germany mapped out the market for bamboo decking and wall cladding.</p>
            </div>
          </div>
          <p style="font-size:15px;color:var(--ink);line-height:1.7;margin:0;">The exchange went both ways: they brought research capacity and fresh eyes, and they left with hands-on experience of building a green industry from the ground up in Africa. And the work they did in those early years laid the groundwork for the technology we use today.</p>
        </div>
      </div>
    </section>

    <!-- The Team Today (Searchable Directory of all 27 named members) -->
    <section style="background:var(--paper);padding:clamp(68px,8vw,108px) 0;border-bottom:1px solid var(--rule);">
      <div class="ab-container">
        <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:32px;">
          <div style="max-width:740px;">
            <div class="font-mono-label" style="color:var(--umber);margin-bottom:10px;">The Team Today</div>
            <h2 style="font-size:clamp(28px,4vw,46px);font-weight:300;margin:0 0 14px;">People building the arc.</h2>
            <p style="font-size:15px;color:var(--umber);line-height:1.65;margin:0;">Our team brings together people who know the highlands of the Afromontane Arc firsthand and people who bring experience from Europe and across Africa. Our roots in this work go back further than African Bamboo itself. Our founders, Khalid and Rania Duri, come from a family business that has worked in Ethiopia’s furniture and timber trade since the 1960s, and they founded African Bamboo in 2012 with offices in Ethiopia and the Netherlands. Today, our team brings [x] years of combined experience in forestry, carbon markets, engineering, and finance.</p>
          </div>
          <input id="team-search" type="search" placeholder="Search name or role..." class="field-input" style="max-width:260px;" />
        </div>

        <div id="team-dept-filters" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:28px;">
          ${['All', 'Leadership', 'Climate & Forestry', 'Manufacturing & R&D', 'Partnerships & Comms', 'Finance & Ops'].map((d, i) => `
            <button type="button" class="team-dept-btn font-mono-label" data-dept="${d}" style="padding:7px 14px;border-radius:9999px;border:1px solid var(--rule);background:${i === 0 ? 'var(--ink)' : 'var(--paper)'};color:${i === 0 ? 'var(--paper)' : 'var(--ink)'};font-size:9.5px;">${d}</button>
          `).join('')}
        </div>

        <div id="team-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));border-top:1px solid var(--rule);border-left:1px solid var(--rule);"></div>

        <div style="margin-top:48px;padding:28px;background:var(--linen);border-radius:12px;">
          <div class="font-mono-label" style="color:var(--moss);margin-bottom:8px;">Our Support Team</div>
          <p style="font-size:14.5px;color:var(--umber);line-height:1.65;margin:0;">
            Our drivers, gardeners, cleaners, and kitchen staff keep African Bamboo running every day, and they are as much a part of our team as anyone else. We are grateful to <strong style="color:var(--ink);font-weight:500;">${DATA.supportTeam.join(', ')}</strong>.
          </p>
        </div>
      </div>
    </section>

    <!-- Advisors -->
    <section style="background:var(--paper);padding:clamp(60px,7vw,92px) 0;">
      <div class="ab-container">
        <div class="font-mono-label" style="color:var(--umber);margin-bottom:10px;">Our Advisors</div>
        <h2 style="font-size:clamp(26px,3.4vw,42px);font-weight:300;margin:0 0 32px;">Senior counsel & stewardship.</h2>
        <div class="grid-4" style="border-top:1px solid var(--rule);border-left:1px solid var(--rule);">
          ${DATA.advisors.map(adv => `
            <article style="padding:28px;border-right:1px solid var(--rule);border-bottom:1px solid var(--rule);">
              <div class="font-mono-label" style="color:var(--moss);margin-bottom:8px;">${adv.tag}</div>
              <h3 style="font-size:20px;font-weight:400;margin:0 0 10px;">${adv.name}</h3>
              <p style="font-size:13.5px;color:var(--umber);line-height:1.6;margin:0;">${adv.bio}</p>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    ${renderClosingCTA()}
  `;
}

function renderInsights() {
  return `
    <section style="background:var(--paper);padding:132px 0 56px;border-bottom:1px solid var(--rule);">
      <div class="ab-container">
        <div class="font-mono-label" style="color:var(--umber);margin-bottom:12px;">Knowledge hub</div>
        <h1 style="font-size:clamp(34px,5vw,60px);font-weight:300;letter-spacing:-0.03em;line-height:1.06;max-width:860px;margin:0 0 16px;">
          What we are learning as we build <span class="font-serif-it">nature-based economies.</span>
        </h1>
        <p style="font-size:16px;color:var(--umber);max-width:660px;line-height:1.65;margin:0;">
          Case studies, learnings, stories and news from our work with smallholder farmers, cooperatives and partners.
        </p>
      </div>
    </section>

    <!-- Story Pillar -->
    <section style="background:var(--linen);padding:clamp(60px,7vw,92px) 0;border-bottom:1px solid var(--rule);">
      <div class="ab-container grid-2" style="align-items:center;">
        <div class="photo-frame" style="aspect-ratio:4/3;border-radius:12px;">${imgHTML('insights_pillar', true)}</div>
        <div style="display:flex;flex-direction:column;gap:18px;">
          <div class="font-mono-label" style="color:var(--moss);">Story pillar</div>
          <h2 style="font-size:clamp(28px,3.6vw,44px);font-weight:300;margin:0;">We can’t outperform our ecosystem.</h2>
          <p style="font-size:15px;color:var(--umber);line-height:1.68;margin:0;">
            Our growth is only as strong as the farmers, cooperatives, MSMEs, partners and landscapes around us. This series follows that ecosystem: who is in it, what it needs, and how we grow together.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${['Smallholder farmers and cooperatives', 'MSMEs and value chain actors', 'Partners and buyers', 'Landscapes and biodiversity'].map(t => `
              <span class="font-mono-label" style="font-size:9.5px;padding:6px 10px;background:var(--paper);border:1px solid var(--rule);border-radius:6px;text-transform:none;letter-spacing:0.04em;">${t}</span>
            `).join('')}
          </div>
          <button type="button" onclick="openArticleDrawer(4)" class="btn-dark" style="width:fit-content;">Read the series →</button>
        </div>
      </div>
    </section>

    <!-- Filterable Articles -->
    <section style="background:var(--paper);padding:clamp(64px,7vw,96px) 0;border-bottom:1px solid var(--rule);">
      <div class="ab-container">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-bottom:32px;">
          <h2 style="font-size:clamp(26px,3.2vw,40px);font-weight:300;margin:0;">Publications & Stories</h2>
          <div id="article-filters" style="display:flex;flex-wrap:wrap;gap:8px;">
            ${['All', 'Case study', 'Learning', 'Impact story'].map((t, i) => `
              <button type="button" class="art-filter-btn font-mono-label" data-atype="${t}" style="padding:7px 14px;border-radius:9999px;border:1px solid var(--rule);background:${i === 0 ? 'var(--ink)' : 'var(--paper)'};color:${i === 0 ? 'var(--paper)' : 'var(--ink)'};font-size:9.5px;">${t}</button>
            `).join('')}
          </div>
        </div>
        <div id="articles-grid" class="grid-3" style="border-top:1px solid var(--rule);border-left:1px solid var(--rule);"></div>
      </div>
    </section>

    <!-- In the News (17 searchable entries) -->
    <section style="background:var(--paper);padding:clamp(64px,7vw,96px) 0;">
      <div class="ab-container">
        <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:28px;">
          <div>
            <h2 style="font-size:clamp(26px,3.2vw,40px);font-weight:300;margin:0 0 8px;">In the news</h2>
            <p style="font-size:15px;color:var(--umber);margin:0;">Where African Bamboo has been featured.</p>
          </div>
          <input id="news-search" type="search" placeholder="Filter outlet or title..." class="field-input" style="max-width:260px;" />
        </div>
        <div style="overflow-x:auto;">
          <table class="press-table">
            <thead>
              <tr><th>Outlet</th><th>Title</th><th>Date</th><th>Link</th></tr>
            </thead>
            <tbody id="news-tbody"></tbody>
          </table>
        </div>
      </div>
    </section>

    ${renderClosingCTA()}
  `;
}

function renderCop32() {
  return `
    <section class="hero-section" style="min-height:86vh;">
      <div class="hero-slide active">${imgHTML('cop32_hero', true)}</div>
      <div class="hero-scrim" style="background:linear-gradient(180deg,rgba(10,13,10,0.62) 0%,rgba(10,13,10,0.45) 45%,rgba(10,13,10,0.92) 100%);"></div>
      <div style="height:110px;"></div>
      <div class="ab-container" style="position:relative;z-index:2;padding-top:40px;padding-bottom:64px;">
        <div class="font-mono-label" style="color:#86efac;margin-bottom:16px;">COP32 · Addis Ababa · November 2027</div>
        <h1 style="font-size:clamp(36px,5.6vw,70px);font-weight:300;letter-spacing:-0.032em;line-height:1.04;max-width:900px;margin:0 0 22px;">
          Help us build the <span class="font-serif-it">Bamboo Cloud Pavilion.</span>
        </h1>
        <p style="font-size:18px;color:rgba(245,244,239,0.85);max-width:660px;line-height:1.6;margin:0 0 36px;">
          A pavilion made from Ethiopian highland bamboo, bringing African climate solutions together under one canopy at COP32.
        </p>
        <div id="cop-countdown" style="display:flex;flex-wrap:wrap;gap:14px;">
          ${[['days', 'Days'], ['hours', 'Hours'], ['mins', 'Minutes'], ['secs', 'Seconds']].map(([id, lbl]) => `
            <div style="min-width:92px;padding:16px 20px;border-radius:12px;border:1px solid rgba(245,244,239,0.22);background:rgba(14,17,14,0.55);text-align:center;">
              <div id="cd-${id}" style="font-size:32px;font-weight:300;font-variant-numeric:tabular-nums;">--</div>
              <div class="font-mono-label" style="font-size:9px;opacity:0.7;margin-top:4px;">${lbl}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- The Pavilion -->
    <section style="background:var(--obsidian);color:var(--paper);padding:clamp(68px,8vw,108px) 0;border-top:1px solid rgba(245,244,239,0.12);">
      <div class="ab-container grid-2" style="align-items:center;">
        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="font-mono-label" style="color:#86efac;">The pavilion</div>
          <h2 style="font-size:clamp(28px,3.8vw,46px);font-weight:300;margin:0;">From a farmer’s hillside to the world’s climate stage.</h2>
          <p style="font-size:15.5px;color:rgba(245,244,239,0.78);line-height:1.7;margin:0;">
            Every beam starts as bamboo grown by smallholder farmers on restored highland slopes. At COP32, the pavilion becomes a meeting place where the people doing the work share what it takes to restore land and build green value chains.
          </p>
          <div class="grid-3" style="gap:16px;padding-top:20px;border-top:1px solid rgba(245,244,239,0.16);">
            <div><div style="font-size:20px;font-weight:400;">8 to 19 Nov</div><div class="font-mono-label" style="opacity:0.6;margin-top:4px;">COP32, 2027</div></div>
            <div><div style="font-size:20px;font-weight:400;">Addis Ababa</div><div class="font-mono-label" style="opacity:0.6;margin-top:4px;">Ethiopia hosts</div></div>
            <div><div style="font-size:20px;font-weight:400;">100%</div><div class="font-mono-label" style="opacity:0.6;margin-top:4px;">Native highland bamboo</div></div>
          </div>
        </div>
        <div class="photo-frame dark-frame" style="aspect-ratio:4/3;border-radius:12px;">${imgHTML('cop32_detail', false)}</div>
      </div>
    </section>

    <!-- Why Sponsor -->
    <section style="background:#141814;color:var(--paper);padding:clamp(64px,7vw,96px) 0;border-top:1px solid rgba(245,244,239,0.12);">
      <div class="ab-container">
        <div class="font-mono-label" style="color:#86efac;margin-bottom:10px;">Why sponsor</div>
        <h2 style="font-size:clamp(28px,3.8vw,46px);font-weight:300;margin:0 0 36px;">Put your name on African climate action.</h2>
        <div class="grid-3" style="gap:20px;">
          ${[
            ['Visibility', 'Be seen at COP32', 'Your brand on the pavilion and its programme, in front of leaders, investors and media.'],
            ['Impact', 'Back real impact', 'Your support reaches the smallholder farmers and enterprises behind every beam.'],
            ['Legacy', 'A lasting legacy', 'After COP32 the pavilion moves to a permanent site, with sponsors recognized there too.']
          ].map(([lbl, title, text]) => `
            <div style="padding:32px;border:1px solid rgba(245,244,239,0.16);border-radius:14px;background:rgba(255,255,255,0.03);">
              <div class="font-mono-label" style="color:#86efac;margin-bottom:12px;">${lbl}</div>
              <h3 style="font-size:22px;font-weight:400;margin:0 0 12px;">${title}</h3>
              <p style="font-size:14.5px;color:rgba(245,244,239,0.75);line-height:1.65;margin:0;">${text}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Make a Pledge -->
    <section style="background:var(--obsidian);color:var(--paper);padding:clamp(68px,8vw,108px) 0;border-top:1px solid rgba(245,244,239,0.12);">
      <div class="ab-container grid-2" style="align-items:start;">
        <div>
          <div class="font-mono-label" style="color:#86efac;margin-bottom:12px;">Sponsor the pavilion</div>
          <h2 style="font-size:clamp(28px,3.8vw,46px);font-weight:300;margin:0 0 16px;">Make a pledge.</h2>
          <p style="font-size:15.5px;color:rgba(245,244,239,0.75);line-height:1.68;margin:0;">
            Pledges fund the pavilion: design development and engineering, engineered bamboo and fabrication, logistics and installation, the programme, and documentation and legacy.
          </p>
        </div>
        <div id="pledge-box" style="padding:32px;border:1px solid rgba(245,244,239,0.2);border-radius:16px;background:rgba(255,255,255,0.04);">
          <form id="pledge-form" style="display:flex;flex-direction:column;gap:18px;">
            <div>
              <div class="font-mono-label" style="opacity:0.75;margin-bottom:10px;">Select pledge level</div>
              <div style="display:flex;flex-wrap:wrap;gap:10px;">
                ${['Supporter', 'Partner', 'Champion'].map(t => `
                  <button type="button" class="tier-btn font-mono-label" data-tier="${t}" style="padding:10px 16px;border-radius:8px;border:1px solid rgba(245,244,239,${t === 'Partner' ? '0.95' : '0.28'});background:${t === 'Partner' ? 'var(--paper)' : 'transparent'};color:${t === 'Partner' ? 'var(--ink)' : 'var(--paper)'};">${t} · [AMOUNT]</button>
                `).join('')}
              </div>
            </div>
            <div>
              <label class="font-mono-label" style="display:block;margin-bottom:6px;opacity:0.75;">Full name</label>
              <input required name="name" class="field-input dark-field" placeholder="Your full name" />
            </div>
            <div>
              <label class="font-mono-label" style="display:block;margin-bottom:6px;opacity:0.75;">Organization</label>
              <input required name="org" class="field-input dark-field" placeholder="Organization name" />
            </div>
            <div>
              <label class="font-mono-label" style="display:block;margin-bottom:6px;opacity:0.75;">Email</label>
              <input required type="email" name="email" class="field-input dark-field" placeholder="you@organization.org" />
            </div>
            <button type="submit" class="btn-primary" style="width:100%;">Send my pledge →</button>
          </form>
          <div id="pledge-confirm" style="display:none;flex-direction:column;gap:14px;"></div>
        </div>
      </div>
    </section>
  `;
}

function renderContact() {
  return `
    <section style="background:var(--paper);padding:132px 0 88px;">
      <div class="ab-container grid-2" style="align-items:start;">
        <div style="display:flex;flex-direction:column;gap:28px;">
          <div>
            <div class="font-mono-label" style="color:var(--umber);margin-bottom:12px;">Contact us</div>
            <h1 style="font-size:clamp(34px,4.8vw,58px);font-weight:300;letter-spacing:-0.03em;line-height:1.06;margin:0 0 16px;">
              Let’s build a <span class="font-serif-it">nature-based economy</span> together.
            </h1>
            <p style="font-size:16px;color:var(--umber);line-height:1.65;margin:0;">
              Tell us who you are and what you are looking for. The right person on our team will get back to you.
            </p>
          </div>
          <div style="border-top:1px solid var(--rule);padding-top:24px;display:flex;flex-direction:column;gap:14px;">
            <div class="font-mono-label" style="color:var(--moss);">What happens next</div>
            <div style="font-size:14.5px;color:var(--umber);">1. We route your message to the right team.</div>
            <div style="font-size:14.5px;color:var(--umber);">2. Someone replies within [RESPONSE TIME].</div>
            <div style="font-size:14.5px;color:var(--umber);">3. We set up a call to explore the fit.</div>
          </div>
          <div class="photo-frame" style="aspect-ratio:16/10;border-radius:12px;">${imgHTML('contact_side', false)}</div>
        </div>

        <div style="padding:clamp(24px,4vw,40px);background:var(--ivory);border:1px solid var(--rule);border-radius:16px;">
          <form id="contact-form" style="display:flex;flex-direction:column;gap:18px;">
            <div>
              <div class="font-mono-label" style="color:var(--umber);margin-bottom:10px;">I am a...</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${[
                  ['Carbon buyer', 'Volume and vintage of credits you are looking for', 'Climate & Voluntary Carbon Desk'],
                  ['Development partner', 'Program, region or theme of interest', 'Public-Private Partnerships'],
                  ['Financier', 'Type and size of investment you are considering', 'Strategy & Investor Relations'],
                  ['Other / Collaborator', 'Area of collaboration or inquiry', 'Communications & Partnerships']
                ].map(([lbl, prompt, team], i) => `
                  <button type="button" class="role-btn font-mono-label" data-prompt="${prompt}" data-team="${team}" style="padding:9px 14px;border-radius:8px;border:1px solid var(--rule);background:${i === 0 ? 'var(--ink)' : 'var(--paper)'};color:${i === 0 ? 'var(--paper)' : 'var(--ink)'};font-size:10px;">${lbl}</button>
                `).join('')}
              </div>
            </div>
            <div>
              <label class="font-mono-label" style="display:block;color:var(--umber);margin-bottom:6px;">Full name</label>
              <input required name="fullName" class="field-input" placeholder="Your full name" />
            </div>
            <div>
              <label class="font-mono-label" style="display:block;color:var(--umber);margin-bottom:6px;">Organization</label>
              <input required name="organization" class="field-input" placeholder="Organization name" />
            </div>
            <div>
              <label class="font-mono-label" style="display:block;color:var(--umber);margin-bottom:6px;">Work email</label>
              <input required type="email" name="email" class="field-input" placeholder="name@organization.org" />
            </div>
            <div>
              <label id="ct-dyn-label" class="font-mono-label" style="display:block;color:var(--umber);margin-bottom:6px;">Volume and vintage of credits you are looking for</label>
              <input required name="specific" class="field-input" placeholder="Share a brief note" />
            </div>
            <div>
              <label class="font-mono-label" style="display:block;color:var(--umber);margin-bottom:6px;">How can we work together?</label>
              <textarea required name="message" rows="4" class="field-input" placeholder="Tell us about your goals and timeline..."></textarea>
            </div>
            <button type="submit" class="btn-dark" style="width:100%;">Send message →</button>
          </form>
          <div id="contact-confirm" style="display:none;flex-direction:column;gap:14px;"></div>
        </div>
      </div>
    </section>
  `;
}

/* ================= Drawers & Helpers ================= */
function openDetailDrawer(html) {
  document.getElementById('detail-drawer').innerHTML = html;
  document.getElementById('detail-drawer').classList.add('open');
  document.getElementById('detail-backdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeDetailDrawer() {
  document.getElementById('detail-drawer').classList.remove('open');
  document.getElementById('detail-backdrop').classList.remove('open');
  document.body.style.overflow = '';
}

function openProjectDrawer(idx) {
  const p = DATA.projects[idx];
  if (!p) return;
  openDetailDrawer(`
    <div style="padding:32px;display:flex;flex-direction:column;gap:22px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <span class="font-mono-label" style="color:var(--moss);">${p.code} · ${p.location}</span>
        <button type="button" onclick="closeDetailDrawer()" class="font-mono-label" style="padding:6px 12px;border:1px solid var(--rule);border-radius:8px;">Close</button>
      </div>
      <div class="photo-frame" style="aspect-ratio:16/10;border-radius:10px;">${imgHTML(p.slot, true)}</div>
      <h3 style="font-size:28px;font-weight:300;margin:0;">${p.title}</h3>
      <p style="font-size:15px;color:var(--umber);line-height:1.68;margin:0;">${p.description}</p>
      <div style="border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);padding:18px 0;display:flex;flex-direction:column;gap:10px;font-size:13.5px;">
        <div><strong>Registry / Standard:</strong> ${p.registry}</div>
        <div><strong>Strategic Partners:</strong> ${p.strategicPartners}</div>
        ${p.commercialPartners ? `<div><strong>Commercial Partners:</strong> ${p.commercialPartners}</div>` : ''}
        <div><strong>Funders:</strong> ${p.funders}</div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px;">
        ${p.figures.map(f => `<div style="padding:14px;background:var(--linen);border-radius:8px;font-family:var(--font-mono);font-size:12px;">${f}</div>`).join('')}
      </div>
      <a href="#solutions/${p.solutionId}" onclick="closeDetailDrawer()" class="btn-dark" style="width:fit-content;">See Solution 0${p.solutionId} →</a>
    </div>
  `);
}

function openTeamDrawer(idx) {
  const m = DATA.team[idx];
  if (!m) return;
  openDetailDrawer(`
    <div style="padding:32px;display:flex;flex-direction:column;gap:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="font-mono-label" style="color:var(--moss);">${m.dept}</span>
        <button type="button" onclick="closeDetailDrawer()" class="font-mono-label" style="padding:6px 12px;border:1px solid var(--rule);border-radius:8px;">Close</button>
      </div>
      <div style="width:64px;height:64px;border-radius:9999px;background:var(--moss);color:var(--paper);display:flex;align-items:center;justify-content:center;font-family:var(--font-mono);font-size:18px;">${m.initials}</div>
      <div>
        <h3 style="font-size:28px;font-weight:300;margin:0;">${m.name}</h3>
        <div style="font-size:14px;color:var(--umber);margin-top:4px;">${m.role}</div>
      </div>
      <p style="font-size:15px;color:var(--ink);line-height:1.72;margin:0;border-top:1px solid var(--rule);padding-top:20px;">${m.bio}</p>
    </div>
  `);
}

function openArticleDrawer(idx) {
  const a = DATA.articles[idx];
  if (!a) return;
  openDetailDrawer(`
    <div style="padding:32px;display:flex;flex-direction:column;gap:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="font-mono-label" style="color:var(--moss);">${a.type} · ${a.date}</span>
        <button type="button" onclick="closeDetailDrawer()" class="font-mono-label" style="padding:6px 12px;border:1px solid var(--rule);border-radius:8px;">Close</button>
      </div>
      <h3 style="font-size:26px;font-weight:300;line-height:1.2;margin:0;">${a.title}</h3>
      <p style="font-size:15px;color:var(--umber);line-height:1.7;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);padding:20px 0;margin:0;">
        ${a.summary === 'In preparation' ? 'This publication is currently in preparation by the African Bamboo team. Contact us to request an early briefing or release notification.' : a.summary}
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <a href="#solutions/${a.solutionId}" onclick="closeDetailDrawer()" class="btn-dark">Related Solution 0${a.solutionId} →</a>
        <a href="#contact" onclick="closeDetailDrawer()" class="font-mono-label" style="padding:12px 20px;border:1px solid var(--rule);border-radius:9999px;">Request briefing</a>
      </div>
    </div>
  `);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2600);
}

function copyTextSafe(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('Copied summary to clipboard');
  } catch (err) {
    showToast('Summary ready to copy');
  }
}

function goContactRole(roleLabel) {
  pendingContactRole = roleLabel;
  if (location.hash === '#contact') {
    initContact();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    location.hash = '#contact';
  }
}


/* ================= Lazy Media Slots Swapper (Persistent) ================= */
function renderMediaSlotsList() {
  const list = document.getElementById('media-slots-list');
  if (!list) return;
  const entries = Object.entries(PHOTO_SLOTS);
  const primary = entries.filter(([k]) => !/^sol\d_m\d+$/.test(k));
  const mech = entries.filter(([k]) => /^sol\d_m\d+$/.test(k));
  const overrideCount = Object.keys(mediaOverrides).length;

  const itemHTML = ([key, s]) => {
    const isModified = Boolean(mediaOverrides[key]);
    return `
      <div data-slot-card="${key}" style="display:flex;flex-direction:column;gap:8px;padding-bottom:16px;border-bottom:1px solid var(--rule);">
        <div style="display:flex;gap:12px;align-items:center;">
          <img src="${escapeAttr(s.url)}" alt="" data-preview-slot="${key}" loading="lazy" style="width:72px;height:50px;object-fit:cover;border-radius:6px;background:var(--linen);flex-shrink:0;" onerror="this.style.opacity='0.2'" />
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="font-mono-label" style="color:var(--moss);font-size:9.5px;">${key}</span>
              ${isModified ? '<span class="slot-modified-badge">Custom</span>' : ''}
            </div>
            <div style="font-size:13px;font-weight:500;">${s.label}</div>
          </div>
          ${isModified ? `<button type="button" onclick="resetSlot('${key}')" class="font-mono-label" style="padding:4px 8px;border:1px solid var(--rule);border-radius:6px;font-size:9px;color:var(--umber);">Reset</button>` : ''}
        </div>
        <div style="display:flex;gap:6px;">
          <input type="url" data-url-slot="${key}" placeholder="Paste direct image URL..." class="field-input" style="padding:8px 10px;font-size:12px;" />
          <button type="button" onclick="applySlotUrl('${key}')" class="font-mono-label" style="padding:0 12px;background:var(--ink);color:var(--paper);border-radius:6px;font-size:9.5px;">Apply</button>
          <label class="font-mono-label" style="display:inline-flex;align-items:center;padding:0 10px;border:1px solid var(--rule);border-radius:6px;font-size:9.5px;cursor:pointer;">
            File<input type="file" accept="image/*" style="display:none;" onchange="handleSlotFile('${key}', this.files[0])" />
          </label>
        </div>
      </div>
    `;
  };

  const toolbar = `
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;background:var(--linen);border:1px solid var(--rule);border-radius:10px;">
      <div class="font-mono-label" style="color:var(--umber);font-size:9.5px;">
        ${entries.length} slots · ${overrideCount} custom ${overrideCount === 1 ? 'override' : 'overrides'}
      </div>
      <div style="display:flex;gap:6px;">
        <button type="button" onclick="exportMediaSlotsJSON()" class="font-mono-label" style="padding:6px 10px;background:var(--moss);color:var(--ivory);border-radius:6px;font-size:9px;">Export JSON</button>
        ${overrideCount > 0 ? '<button type="button" onclick="resetAllSlots()" class="font-mono-label" style="padding:6px 10px;border:1px solid var(--rule);border-radius:6px;font-size:9px;color:var(--umber);">Reset all</button>' : ''}
      </div>
    </div>
  `;

  list.innerHTML = toolbar + primary.map(itemHTML).join('') + `
    <details style="margin-top:8px;">
      <summary class="font-mono-label" style="cursor:pointer;color:var(--moss);padding:10px 0;">Delivery Mechanism Photos (${mech.length}) ▾</summary>
      <div style="display:flex;flex-direction:column;gap:16px;padding-top:12px;">${mech.map(itemHTML).join('')}</div>
    </details>
  `;
  mediaDrawerBuilt = true;
}

function updateLiveSlot(key, newUrl, persist = true) {
  if (!newUrl || !PHOTO_SLOTS[key]) return;
  PHOTO_SLOTS[key].url = newUrl;
  if (persist) {
    mediaOverrides[key] = newUrl;
    saveMediaOverrides();
  }
  document.querySelectorAll(`img[data-slot="${key}"], img[data-preview-slot="${key}"]`).forEach(img => {
    delete img.dataset.failed;
    img.style.display = '';
    img.style.opacity = '';
    img.src = newUrl;
    const fb = img.parentElement?.querySelector('.photo-fallback-plate');
    if (fb) fb.remove();
  });
  if (mediaDrawerBuilt) renderMediaSlotsList();
  showToast(`Updated photo: ${key}`);
}

function applySlotUrl(key) {
  const inp = document.querySelector(`input[data-url-slot="${key}"]`);
  if (inp && inp.value.trim()) updateLiveSlot(key, inp.value.trim());
}

function handleSlotFile(key, file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => updateLiveSlot(key, e.target.result);
  reader.readAsDataURL(file);
}

function resetSlot(key) {
  if (!DEFAULT_PHOTO_SLOTS[key]) return;
  delete mediaOverrides[key];
  saveMediaOverrides();
  const original = DEFAULT_PHOTO_SLOTS[key].url;
  updateLiveSlot(key, original, false);
  showToast(`Reset photo: ${key}`);
}

function resetAllSlots() {
  mediaOverrides = {};
  try { localStorage.removeItem(STORAGE_KEYS.mediaOverrides); } catch {}
  Object.keys(DEFAULT_PHOTO_SLOTS).forEach(k => {
    PHOTO_SLOTS[k].url = DEFAULT_PHOTO_SLOTS[k].url;
    document.querySelectorAll(`img[data-slot="${k}"]`).forEach(img => {
      delete img.dataset.failed;
      img.style.display = '';
      img.src = PHOTO_SLOTS[k].url;
      const fb = img.parentElement?.querySelector('.photo-fallback-plate');
      if (fb) fb.remove();
    });
  });
  renderMediaSlotsList();
  showToast('All photo slots reset to defaults');
}

function exportMediaSlotsJSON() {
  const blob = new Blob([JSON.stringify(PHOTO_SLOTS, null, 2) + '\n'], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'media-slots.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  showToast('Exported media-slots.json');
}

/* ================= Carousel Helpers (Leak-Free + Keyboard) ================= */
function cleanupPeekCarousels() {
  peekCleanupFns.forEach(fn => fn());
  peekCleanupFns = [];
}

function initPeekCarousel(trackId, countId, barId, total) {
  const track = document.getElementById(trackId);
  if (!track) return;
  const pad = n => String(n).padStart(2, '0');
  const stepWidth = () => track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 24 : 360;

  const updateMeta = () => {
    const idx = Math.min(total - 1, Math.max(0, Math.round(track.scrollLeft / stepWidth())));
    const countEl = document.getElementById(countId);
    const barEl = document.getElementById(barId);
    if (countEl) countEl.textContent = `${pad(idx + 1)} / ${pad(total)}`;
    if (barEl) barEl.style.width = `${((idx + 1) / total) * 100}%`;
  };

  track.addEventListener('scroll', updateMeta, { passive: true });
  document.querySelectorAll(`[data-peek-prev="${trackId}"]`).forEach(btn =>
    btn.addEventListener('click', () => track.scrollBy({ left: -stepWidth(), behavior: 'smooth' }))
  );
  document.querySelectorAll(`[data-peek-next="${trackId}"]`).forEach(btn =>
    btn.addEventListener('click', () => track.scrollBy({ left: stepWidth(), behavior: 'smooth' }))
  );
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); track.scrollBy({ left: stepWidth(), behavior: 'smooth' }); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: -stepWidth(), behavior: 'smooth' }); }
  });

  let down = false, startX = 0, scrollStart = 0;
  const onDown = e => { down = true; startX = e.pageX; scrollStart = track.scrollLeft; };
  const onUp = () => { down = false; };
  const onMove = e => {
    if (!down) return;
    e.preventDefault();
    track.scrollLeft = scrollStart - (e.pageX - startX);
  };
  track.addEventListener('mousedown', onDown);
  window.addEventListener('mouseup', onUp);
  track.addEventListener('mousemove', onMove);
  peekCleanupFns.push(() => {
    track.removeEventListener('mousedown', onDown);
    window.removeEventListener('mouseup', onUp);
    track.removeEventListener('mousemove', onMove);
  });
}

/* ================= Scroll Reveal Choreography ================= */
function initRevealObserver() {
  if (revealObserver) { revealObserver.disconnect(); revealObserver = null; }
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll('#app-root section');
  if (prefersReduced || !('IntersectionObserver' in window)) return;
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        entry.target.classList.remove('will-animate');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
  targets.forEach((el, idx) => {
    if (idx === 0) return; // keep hero / above-the-fold immediately visible
    el.classList.add('reveal', 'will-animate');
    revealObserver.observe(el);
  });
}

/* ================= Route Metadata (SEO Titles & Descriptions) ================= */
const ROUTE_META = {
  home: ['African Bamboo — Nature-Based Economies in the Eastern Afromontane Arc', 'Building nature-based economies that create higher-value markets across the Eastern Afromontane Arc through regenerative agroforestry, biofertilizer, and bio-composites.'],
  approach: ['Our Approach — African Bamboo', 'Three integrated pathways turning degraded highland ecosystems into resilient nature-based economies.'],
  'solutions/1': ['Permanence Through Community-Led Agroforestry — African Bamboo', 'Native highland bamboo and indigenous trees integrated into smallholder crop and livestock systems.'],
  'solutions/2': ['Bio-waste to Healthy Soils — African Bamboo', 'Forest-residue-based biochar and biofertilizer restoring acidic highland soils and building soil carbon.'],
  'solutions/3': ['Bio-composite Manufacturing Platform — African Bamboo', 'Industrial bamboo and natural fiber composites replacing high-carbon building materials.'],
  projects: ['Our Projects — African Bamboo', 'Explore African Bamboo restoration, soil carbon, and bio-composite manufacturing dossiers.'],
  about: ['About Us — African Bamboo', 'Mission, story, 4-country footprint, leadership team, support staff, and advisors behind African Bamboo.'],
  insights: ['Insights & Press — African Bamboo', 'Field briefings, research articles, and international press coverage of African Bamboo.'],
  cop32: ['COP 32 · Bamboo Cloud Pavilion — African Bamboo', 'Join African Bamboo at the Bamboo Cloud Pavilion in Addis Ababa for COP 32.'],
  contact: ['Contact Us — African Bamboo', 'Connect with our carbon, development partner, finance, or collaboration teams.']
};

function updateRouteMeta(page, sub) {
  const key = page === 'solutions' ? `solutions/${sub || 1}` : (ROUTE_META[page] ? page : 'home');
  const [title, desc] = ROUTE_META[key] || ROUTE_META.home;
  document.title = title;
  let meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', desc);
}

function pulseRouteProgress() {
  const bar = document.getElementById('route-progress');
  if (!bar) return;
  bar.style.transition = 'none';
  bar.style.width = '0%';
  bar.style.opacity = '1';
  requestAnimationFrame(() => {
    bar.style.transition = 'width 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease';
    bar.style.width = '100%';
    setTimeout(() => { bar.style.opacity = '0'; }, 340);
  });
}


/* ================= Route Initializers ================= */
function clearTimers() {
  clearInterval(heroTimer);
  clearInterval(spotTimer);
  clearInterval(copTimer);
}

function setHeroSlide(i) {
  activeHeroIdx = (i + DATA.heroSlides.length) % DATA.heroSlides.length;
  document.querySelectorAll('[data-hero-slide]').forEach((el, idx) => el.classList.toggle('active', idx === activeHeroIdx));
  document.querySelectorAll('.hero-dot').forEach((btn, idx) => {
    btn.style.borderColor = idx === activeHeroIdx ? 'rgba(245,244,239,0.95)' : 'rgba(245,244,239,0.32)';
    btn.style.background = idx === activeHeroIdx ? 'rgba(245,244,239,0.18)' : 'transparent';
  });
  const cap = document.getElementById('hero-caption');
  if (cap) cap.textContent = DATA.heroSlides[activeHeroIdx].caption;
}

function drawSpotlight(i) {
  activeSpotIdx = (i + DATA.projects.length) % DATA.projects.length;
  const p = DATA.projects[activeSpotIdx];
  const f = document.getElementById('spotlight-frame');
  if (!f) return;
  f.innerHTML = `
    <div style="position:absolute;inset:0;">${imgHTML(p.slot, false)}</div>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,17,14,0.35) 0%,rgba(14,17,14,0.88) 100%);pointer-events:none;"></div>
    <div class="font-mono-label" style="position:relative;z-index:2;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
      <span>${p.code}</span><span>${p.location}</span>
    </div>
    <div style="position:relative;z-index:2;max-width:740px;display:flex;flex-direction:column;gap:14px;padding-top:48px;">
      <h3 style="font-size:clamp(28px,4vw,48px);font-weight:300;letter-spacing:-0.028em;margin:0;">${p.title}</h3>
      <p style="font-size:15px;color:rgba(245,244,239,0.86);line-height:1.6;margin:0;">${p.description}</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${p.chips.map(c => `<span style="font-family:var(--font-mono);font-size:10.5px;padding:5px 10px;border:1px solid rgba(245,244,239,0.3);border-radius:6px;background:rgba(14,17,14,0.45);">${c}</span>`).join('')}
        <span style="font-family:var(--font-mono);font-size:10.5px;padding:5px 10px;border-radius:6px;background:rgba(35,61,46,0.85);">${p.registry}</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:22px;padding:12px 0;border-top:1px solid rgba(245,244,239,0.2);border-bottom:1px solid rgba(245,244,239,0.2);font-family:var(--font-mono);font-size:12px;">
        ${p.figures.map(fig => `<div><div>${fig}</div><div style="font-size:9px;opacity:0.6;text-transform:uppercase;">Target</div></div>`).join('')}
      </div>
      <div class="font-mono-label" style="font-size:10px;opacity:0.8;text-transform:none;letter-spacing:0.04em;">Partners: ${p.strategicPartners}${p.commercialPartners ? ', ' + p.commercialPartners : ''}</div>
      <a href="#solutions/${p.solutionId}" class="btn-primary" style="width:fit-content;">See Solution 0${p.solutionId} →</a>
    </div>
  `;
  document.querySelectorAll('.spot-tab').forEach((tab, idx) => {
    tab.style.background = idx === activeSpotIdx ? 'var(--linen)' : 'var(--paper)';
    tab.style.borderColor = idx === activeSpotIdx ? 'var(--moss)' : 'var(--rule)';
  });
}

function initHome() {
  document.querySelectorAll('.hero-dot').forEach(btn => btn.addEventListener('click', () => {
    setHeroSlide(Number(btn.dataset.heroIdx));
  }));
  heroTimer = setInterval(() => setHeroSlide(activeHeroIdx + 1), 6500);

  // Home approach sticky switcher
  document.querySelectorAll('.home-ap-item').forEach(item => {
    const activate = () => {
      const idx = Number(item.dataset.apIdx);
      document.querySelectorAll('[data-home-ap-img]').forEach((imgWrap, i) => imgWrap.style.opacity = i === idx ? '1' : '0');
      const cap = document.getElementById('home-ap-cap');
      if (cap) cap.textContent = `0${idx + 1} · ${DATA.approach[idx].title}`;
    };
    item.addEventListener('mouseenter', activate);
    item.addEventListener('click', activate);
  });

  // Solutions tilted carousel
  initPeekCarousel('sol-peek-track', 'sol-peek-count', 'sol-peek-bar', DATA.solutions.length);

  // Spotlight carousel
  drawSpotlight(0);
  let progress = 0;
  const bar = document.getElementById('spot-bar');
  const resetSpot = idx => { drawSpotlight(idx); progress = 0; if (bar) bar.style.width = '0%'; };
  document.querySelectorAll('.spot-tab').forEach(t => t.addEventListener('click', () => resetSpot(Number(t.dataset.spotIdx))));
  document.getElementById('spot-prev')?.addEventListener('click', () => resetSpot(activeSpotIdx - 1));
  document.getElementById('spot-next')?.addEventListener('click', () => resetSpot(activeSpotIdx + 1));
  spotTimer = setInterval(() => {
    progress += 2;
    if (bar) bar.style.width = `${progress}%`;
    if (progress >= 100) resetSpot(activeSpotIdx + 1);
  }, 180);

  // Partner constellation filter (all 31)
  const grid = document.getElementById('partner-grid');
  const drawPartners = cat => {
    const items = DATA.partners.filter(p => cat === 'All' || p.cat === cat);
    grid.innerHTML = items.map(p => `
      <div style="padding:20px;border-right:1px solid var(--rule);border-bottom:1px solid var(--rule);display:flex;flex-direction:column;justify-content:center;gap:4px;min-height:82px;">
        <span style="font-size:14px;font-weight:500;">${p.name}</span>
        <span class="font-mono-label" style="font-size:9px;color:var(--umber);">${p.cat}</span>
      </div>
    `).join('');
  };
  drawPartners('All');
  document.querySelectorAll('.partner-filter-btn').forEach(btn => btn.addEventListener('click', () => {
    drawPartners(btn.dataset.pcat);
    document.querySelectorAll('.partner-filter-btn').forEach(b => {
      const active = b === btn;
      b.style.background = active ? 'var(--ink)' : 'var(--paper)';
      b.style.color = active ? 'var(--paper)' : 'var(--ink)';
    });
  }));
}

function initSolution(id) {
  const s = DATA.solutions.find(x => x.id === Number(id)) || DATA.solutions[0];
  initPeekCarousel('dm-peek-track', 'dm-peek-count', 'dm-peek-bar', s.mechanisms.length);
}

function initAbout() {
  let currentDept = 'All', query = '';
  const grid = document.getElementById('team-grid');
  const drawTeam = () => {
    const items = DATA.team
      .map((m, idx) => ({ m, idx }))
      .filter(({ m }) => (currentDept === 'All' || m.dept === currentDept) && `${m.name} ${m.role}`.toLowerCase().includes(query));
    grid.innerHTML = items.length ? items.map(({ m, idx }) => `
      <button type="button" onclick="openTeamDrawer(${idx})" style="padding:22px;border-right:1px solid var(--rule);border-bottom:1px solid var(--rule);text-align:left;display:flex;flex-direction:column;gap:8px;background:var(--paper);">
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="width:40px;height:40px;border-radius:9999px;background:var(--linen);color:var(--moss);display:flex;align-items:center;justify-content:center;font-family:var(--font-mono);font-size:12px;flex-shrink:0;">${m.initials}</div>
          <div style="min-width:0;">
            <div style="font-size:15px;font-weight:500;">${m.name}</div>
            <div style="font-size:12.5px;color:var(--umber);">${m.role}</div>
          </div>
        </div>
        <div class="font-mono-label" style="font-size:9px;color:var(--moss);margin-top:4px;">Read bio →</div>
      </button>
    `).join('') : `<div style="padding:28px;color:var(--umber);">No matching team members found.</div>`;
  };
  drawTeam();
  document.getElementById('team-search')?.addEventListener('input', e => { query = e.target.value.toLowerCase(); drawTeam(); });
  document.querySelectorAll('.team-dept-btn').forEach(btn => btn.addEventListener('click', () => {
    currentDept = btn.dataset.dept;
    drawTeam();
    document.querySelectorAll('.team-dept-btn').forEach(b => {
      const active = b === btn;
      b.style.background = active ? 'var(--ink)' : 'var(--paper)';
      b.style.color = active ? 'var(--paper)' : 'var(--ink)';
    });
  }));
}

function initInsights() {
  const aGrid = document.getElementById('articles-grid');
  const drawArticles = type => {
    const items = DATA.articles.map((a, idx) => ({ a, idx })).filter(x => type === 'All' || x.a.type === type);
    aGrid.innerHTML = items.map(({ a, idx }) => `
      <article style="padding:28px;border-right:1px solid var(--rule);border-bottom:1px solid var(--rule);display:flex;flex-direction:column;justify-content:space-between;gap:20px;">
        <div>
          <div class="font-mono-label" style="display:flex;justify-content:space-between;gap:12px;font-size:9.5px;margin-bottom:14px;">
            <span style="color:var(--moss);">${a.type}</span>
            <span style="color:var(--umber);">${a.date}</span>
          </div>
          <h3 style="font-size:20px;font-weight:400;line-height:1.3;margin:0 0 10px;">${a.title}</h3>
          <p style="font-size:14px;color:var(--umber);margin:0;">${a.summary}</p>
        </div>
        <button type="button" onclick="openArticleDrawer(${idx})" class="font-mono-label" style="text-align:left;padding-top:14px;border-top:1px solid var(--rule);">Read more →</button>
      </article>
    `).join('');
  };
  drawArticles('All');
  document.querySelectorAll('.art-filter-btn').forEach(btn => btn.addEventListener('click', () => {
    drawArticles(btn.dataset.atype);
    document.querySelectorAll('.art-filter-btn').forEach(b => {
      const active = b === btn;
      b.style.background = active ? 'var(--ink)' : 'var(--paper)';
      b.style.color = active ? 'var(--paper)' : 'var(--ink)';
    });
  }));

  const tbody = document.getElementById('news-tbody');
  const drawNews = q => {
    const rows = DATA.news.filter(n => `${n.outlet} ${n.title} ${n.date}`.toLowerCase().includes(q));
    tbody.innerHTML = rows.map(n => `
      <tr>
        <td style="font-weight:500;font-size:13.5px;white-space:nowrap;">${n.outlet}</td>
        <td style="font-size:14px;">${n.title}</td>
        <td class="font-mono-label" style="font-size:10px;color:var(--umber);white-space:nowrap;text-transform:none;letter-spacing:0.04em;">${n.date}</td>
        <td class="font-mono-label" style="font-size:10px;white-space:nowrap;">${n.url ? `<a href="${n.url}" target="_blank" rel="noopener noreferrer" style="color:var(--moss);text-decoration:underline;">Visit ↗</a>` : '<span style="opacity:0.45;">Pending</span>'}</td>
      </tr>
    `).join('');
  };
  drawNews('');
  document.getElementById('news-search')?.addEventListener('input', e => drawNews(e.target.value.toLowerCase()));
}

function initCop32() {
  const target = new Date('2027-11-08T09:00:00+03:00').getTime();
  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = String(v).padStart(2, '0'); };
    set('cd-days', d); set('cd-hours', h); set('cd-mins', m); set('cd-secs', s);
  };
  tick();
  copTimer = setInterval(tick, 1000);

  document.querySelectorAll('.tier-btn').forEach(btn => btn.addEventListener('click', () => {
    selectedTier = btn.dataset.tier;
    document.querySelectorAll('.tier-btn').forEach(b => {
      const active = b === btn;
      b.style.borderColor = active ? 'rgba(245,244,239,0.95)' : 'rgba(245,244,239,0.28)';
      b.style.background = active ? 'var(--paper)' : 'transparent';
      b.style.color = active ? 'var(--ink)' : 'var(--paper)';
    });
  }));

  document.getElementById('pledge-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const summary = `COP32 Bamboo Cloud Pavilion Pledge\nTier: ${selectedTier}\nName: ${fd.get('name')}\nOrganization: ${fd.get('org')}\nEmail: ${fd.get('email')}`;
    e.target.style.display = 'none';
    const c = document.getElementById('pledge-confirm');
    c.style.display = 'flex';
    c.innerHTML = `
      <div class="font-mono-label" style="color:#86efac;">Pledge recorded (demo preview)</div>
      <h3 style="font-size:24px;font-weight:300;margin:0;">Thank you, ${fd.get('name')}.</h3>
      <p style="font-size:14px;color:rgba(245,244,239,0.78);line-height:1.6;margin:0;">Your ${selectedTier} tier pledge request for ${fd.get('org')} is ready for follow-up with the COP32 Pavilion team.</p>
      <button type="button" id="copy-pledge" class="btn-primary" style="width:fit-content;">Copy pledge summary</button>
    `;
    document.getElementById('copy-pledge').addEventListener('click', () => copyTextSafe(summary));
  });
}

function initContact() {
  const roleBtns = document.querySelectorAll('.role-btn');
  roleBtns.forEach(btn => btn.addEventListener('click', () => {
    selectedRole = { label: btn.textContent.trim(), team: btn.dataset.team };
    document.getElementById('ct-dyn-label').textContent = btn.dataset.prompt;
    roleBtns.forEach(b => {
      const active = b === btn;
      b.style.background = active ? 'var(--ink)' : 'var(--paper)';
      b.style.color = active ? 'var(--paper)' : 'var(--ink)';
    });
  }));
  if (pendingContactRole) {
    const match = Array.from(roleBtns).find(b => b.textContent.trim() === pendingContactRole);
    if (match) match.click();
    pendingContactRole = null;
  }

  document.getElementById('contact-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const summary = `African Bamboo Inquiry\nRole: ${selectedRole.label} (${selectedRole.team})\nName: ${fd.get('fullName')}\nOrg: ${fd.get('organization')}\nEmail: ${fd.get('email')}\nDetails: ${fd.get('specific')}\nMessage: ${fd.get('message')}`;
    e.target.style.display = 'none';
    const c = document.getElementById('contact-confirm');
    c.style.display = 'flex';
    c.innerHTML = `
      <div class="font-mono-label" style="color:var(--moss);">Routed to ${selectedRole.team}</div>
      <h3 style="font-size:26px;font-weight:300;margin:0;">Thank you, ${fd.get('fullName')}.</h3>
      <p style="font-size:14.5px;color:var(--umber);line-height:1.6;margin:0;">Your inquiry has been prepared for the right team. Someone will follow up within [RESPONSE TIME].</p>
      <button type="button" id="copy-contact" class="btn-dark" style="width:fit-content;">Copy inquiry summary</button>
    `;
    document.getElementById('copy-contact').addEventListener('click', () => copyTextSafe(summary));
  });
}

/* ================= Header Scroll & Router ================= */
function updateHeaderState() {
  const header = document.getElementById('site-header');
  const progress = document.getElementById('route-progress');
  const y = window.scrollY || 0;
  if (header) {
    if (!hasHeroHeader || y > 48) {
      header.classList.remove('over-hero');
      header.classList.add('scrolled');
    } else {
      header.classList.add('over-hero');
      header.classList.remove('scrolled');
    }
  }
  if (progress) {
    const h = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progress.style.width = `${Math.min(100, (y / h) * 100)}%`;
  }
}


function renderRoute() {
  try {
    clearTimers();
    cleanupPeekCarousels();
    closeDetailDrawer();
    pulseRouteProgress();

    const raw = (location.hash || '#home').replace(/^#/, '');
    const [page, sub] = raw.split('/');
    const root = document.getElementById('app-root');
    const errBox = document.getElementById('app-error');
    if (errBox) errBox.style.display = 'none';

    document.body.dataset.theme = page === 'cop32' ? 'dark' : 'light';
    hasHeroHeader = ['', 'home', 'approach', 'solutions', 'about', 'cop32'].includes(page);

    const ann = document.getElementById('top-announcement');
    if (ann) ann.classList.toggle('hidden', announcementDismissed || (page !== '' && page !== 'home'));

    document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('active', a.dataset.nav === page));
    updateRouteMeta(page, sub);

    root.classList.remove('route-enter');
    if (page === 'approach') { root.innerHTML = renderApproach(); }
    else if (page === 'solutions') { root.innerHTML = renderSolution(sub || 1); initSolution(sub || 1); }
    else if (page === 'projects') { root.innerHTML = renderProjects(); }
    else if (page === 'about') { root.innerHTML = renderAbout(); initAbout(); }
    else if (page === 'insights') { root.innerHTML = renderInsights(); initInsights(); }
    else if (page === 'cop32') { root.innerHTML = renderCop32(); initCop32(); }
    else if (page === 'contact') { root.innerHTML = renderContact(); initContact(); }
    else { root.innerHTML = renderHome(); initHome(); }

    void root.offsetWidth; // restart subtle fade animation
    root.classList.add('route-enter');
    initRevealObserver();

    window.scrollTo({ top: 0, behavior: 'auto' });
    updateHeaderState();
  } catch (err) {
    const errBox = document.getElementById('app-error');
    if (errBox) {
      errBox.style.display = 'block';
      errBox.textContent = `Render error: ${err.message}`;
    }
  }
}

/* ================= Boot ================= */
async function loadSiteData() {
  const [contentRes, mediaRes] = await Promise.all([
    fetch('./data/site-content.json'),
    fetch('./data/media-slots.json')
  ]);
  if (!contentRes.ok) throw new Error(`Could not load data/site-content.json (${contentRes.status})`);
  if (!mediaRes.ok) throw new Error(`Could not load data/media-slots.json (${mediaRes.status})`);
  DATA = await contentRes.json();
  DEFAULT_PHOTO_SLOTS = await mediaRes.json();
  PHOTO_SLOTS = JSON.parse(JSON.stringify(DEFAULT_PHOTO_SLOTS));
  applySavedOverrides();
}

async function boot() {
  try {
    announcementDismissed = localStorage.getItem(STORAGE_KEYS.announcementDismissed) === '1';
  } catch {}

  window.addEventListener('hashchange', renderRoute);
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeDetailDrawer();
      document.getElementById('media-drawer')?.classList.remove('open');
      document.getElementById('media-backdrop')?.classList.remove('open');
      document.getElementById('mobile-menu')?.classList.remove('open');
      document.getElementById('mobile-menu')?.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });

  document.getElementById('open-mobile-menu')?.addEventListener('click', () => {
    const menu = document.getElementById('mobile-menu');
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('close-mobile-menu')?.addEventListener('click', () => {
    const menu = document.getElementById('mobile-menu');
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  });
  document.querySelectorAll('.mobile-link').forEach(a => a.addEventListener('click', () => {
    const menu = document.getElementById('mobile-menu');
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }));

  document.getElementById('detail-backdrop')?.addEventListener('click', closeDetailDrawer);

  const closeMedia = () => {
    document.getElementById('media-drawer')?.classList.remove('open');
    document.getElementById('media-backdrop')?.classList.remove('open');
    document.body.style.overflow = '';
  };
  document.getElementById('open-media-drawer')?.addEventListener('click', () => {
    if (!mediaDrawerBuilt) renderMediaSlotsList();
    document.getElementById('media-drawer')?.classList.add('open');
    document.getElementById('media-backdrop')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('close-media-drawer')?.addEventListener('click', closeMedia);
  document.getElementById('media-backdrop')?.addEventListener('click', closeMedia);

  document.getElementById('dismiss-announcement')?.addEventListener('click', () => {
    announcementDismissed = true;
    try { localStorage.setItem(STORAGE_KEYS.announcementDismissed, '1'); } catch {}
    document.getElementById('top-announcement')?.classList.add('hidden');
  });

  try {
    await loadSiteData();
    renderRoute();
  } catch (err) {
    const errBox = document.getElementById('app-error');
    if (errBox) {
      errBox.style.display = 'block';
      errBox.innerHTML = `<strong>Unable to load site data.</strong><br/>${err.message}<br/><br/>If you opened <code>index.html</code> directly via <code>file://</code>, run a local server instead:<br/><code>python -m http.server 8000</code> and visit <code>http://localhost:8000</code>.`;
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
