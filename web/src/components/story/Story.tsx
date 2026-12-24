"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { storyChapters as chapters, storyIntro as hero } from "@/content/story";
import { Chapter } from "@/components/Chapter";
import { inkPartial } from "./ink";
import { connectors, notes, spans, stops, strokes, type Rect } from "./scene";
import { Drawing } from "./Drawing";
import { StoryStatic } from "./StoryStatic";

/**
 * The scroll story. The stage stays pinned while a camera moves over one
 * sketchbook sheet: it settles on each island while the pen draws it, then
 * flies to the next along the orange flow line, and at the end pulls back to
 * show the whole sheet.
 */

/** Scroll weight of the stay at each stop, and of each flight between stops. */
const STAY = [0.55, 1, 1.2, 1.15, 1.3, 0.95, 1.15];
const FLY = [0.6, 0.6, 1.05, 0.6, 1.05, 0.85];
/** Share of a stay spent drawing; the rest lets the finished scene sit. */
const DRAW = 0.8;

type Seg = { stay: boolean; i: number; a: number; b: number };
const segs: Seg[] = [];
{
  let at = 0;
  STAY.forEach((w, i) => {
    segs.push({ stay: true, i, a: at, b: (at += w) });
    if (i < FLY.length) segs.push({ stay: false, i, a: at, b: (at += FLY[i]) });
  });
  for (const s of segs) {
    s.a /= at;
    s.b /= at;
  }
}

const clamp = (n: number) => Math.min(Math.max(n, 0), 1);
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

type Cam = { cx: number; cy: number; s: number };
type Box = { x: number; y: number; w: number; h: number };

/** Where the drawing may sit on screen: beside the words, or under them on a phone. */
function regionFor(w: number, h: number): Box {
  if (w <= 760) return { x: w * 0.04, y: h * 0.43, w: w * 0.92, h: h * 0.54 };
  return { x: w * 0.37, y: h * 0.1, w: w * 0.6, h: h * 0.84 };
}

/** The camera at a stop; u moves it across a scene too wide to show at once. */
function stopCam(i: number, u: number, R: Box, narrow: boolean): Cam {
  const pad = 30;
  const r: Rect = stops[i];
  const rw = r.x1 - r.x0 + pad * 2;
  const rh = r.y1 - r.y0 + pad * 2;
  const fit = Math.min(R.w / rw, R.h / rh);
  const last = i === stops.length - 1;
  const floor = narrow ? 0.5 : 0.44;
  const s = last ? fit : Math.max(fit, Math.min(floor, R.h / rh));
  const vis = R.w / s;
  const cy = (r.y0 + r.y1) / 2;
  if (vis >= rw) return { cx: (r.x0 + r.x1) / 2, cy, s };
  const a = r.x0 - pad + vis / 2;
  const b = r.x1 + pad - vis / 2;
  return { cx: a + (b - a) * u, cy, s };
}

export function Story() {
  const [still, setStill] = useState(false);
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const culm = useRef<SVGPathElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setStill(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (still) return;
    const el = stage.current;
    const s = svg.current;
    const sec = section.current;
    if (!el || !s || !sec) return;

    const pens = Array.from(s.querySelectorAll<SVGPathElement>("path.pen[data-k]")).map((p) => ({
      el: p,
      st: strokes[Number(p.dataset.k)],
      q: -1,
    }));
    const fills = Array.from(s.querySelectorAll<SVGPathElement>("path[data-f], path.paper[data-k], path.dot[data-k]")).map((p) => {
      const st = strokes[Number(p.dataset.f ?? p.dataset.k)];
      // Masks land as soon as reached, paper once the outline closes, dots halfway.
      const at = st.mask ? 0.001 : st.ink ? 0.5 : 0.98;
      return { el: p, st, at, on: false };
    });
    const flows = Array.from(s.querySelectorAll<SVGPathElement>("path[data-c]")).map((p) => {
      const i = Number(p.dataset.c);
      return { el: p, i, c: connectors[i], q: -1 };
    });
    const words = Array.from(s.querySelectorAll<SVGTextElement>("text[data-n]")).map((t) => ({
      el: t,
      n: notes[Number(t.dataset.n)],
      on: false,
    }));

    let W = 1;
    let Hh = 1;
    let R: Box = { x: 0, y: 0, w: 1, h: 1 };
    let narrow = false;
    const measure = () => {
      W = el.clientWidth;
      Hh = el.clientHeight;
      R = regionFor(W, Hh);
      narrow = W <= 760;
    };
    measure();

    const drawn: number[] = new Array(stops.length).fill(0);
    const flown: number[] = new Array(FLY.length).fill(0);
    let intro = 0;
    let progress = 0;
    let chapter = -1;

    const penAt = (ch: number) => spans[ch][0] + drawn[ch] * (spans[ch][1] - spans[ch][0]);
    const qOf = (st: (typeof strokes)[number]) => clamp((penAt(st.ch) - st.x0) / Math.max(st.x1 - st.x0, 1));
    const flag = (node: Element & { dataset: DOMStringMap }, on: boolean) => {
      if (on) node.dataset.on = "";
      else delete node.dataset.on;
    };

    const render = () => {
      const p = progress;
      const seg = segs.find((g) => p <= g.b) ?? segs[segs.length - 1];
      const t = clamp((p - seg.a) / (seg.b - seg.a));

      // What is drawn: everything before here, and this stop up to t.
      for (let i = 0; i < drawn.length; i++) {
        if (i < seg.i || (!seg.stay && i === seg.i)) drawn[i] = 1;
        else if (seg.stay && i === seg.i) drawn[i] = clamp(t / DRAW);
        else drawn[i] = 0;
      }
      drawn[0] = Math.max(drawn[0], intro);
      for (let i = 0; i < flown.length; i++) flown[i] = i < seg.i ? 1 : !seg.stay && i === seg.i ? t : 0;

      // The camera.
      let cam: Cam;
      if (seg.stay) {
        cam = stopCam(seg.i, clamp(t / DRAW), R, narrow);
      } else {
        const A = stopCam(seg.i, 1, R, narrow);
        const B = stopCam(seg.i + 1, 0, R, narrow);
        const e = ease(t);
        // Rise to see both ends of the journey, then settle in.
        const mid = Math.min(
          A.s,
          B.s,
          (R.w * 0.9) / (Math.abs(B.cx - A.cx) + 260),
          (R.h * 0.9) / (Math.abs(B.cy - A.cy) + 260),
        );
        const ls = (1 - e) * (1 - e) * Math.log(A.s) + 2 * e * (1 - e) * Math.log(mid) + e * e * Math.log(B.s);
        cam = { cx: A.cx + (B.cx - A.cx) * e, cy: A.cy + (B.cy - A.cy) * e, s: Math.exp(ls) };
      }
      const vw = W / cam.s;
      const vh = Hh / cam.s;
      const vx = cam.cx - (R.x + R.w / 2) / cam.s;
      const vy = cam.cy - (R.y + R.h / 2) / cam.s;
      s.setAttribute("viewBox", `${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`);

      // The pen.
      for (const it of pens) {
        const q = Math.round(qOf(it.st) * 90) / 90;
        if (q === it.q) continue;
        it.q = q;
        if (q > 0 && it.st.pen) it.el.setAttribute("d", inkPartial(it.st.pen, q));
        flag(it.el, q > 0);
      }
      for (const it of fills) {
        const on = qOf(it.st) >= it.at;
        if (on !== it.on) flag(it.el, (it.on = on));
      }
      for (const it of flows) {
        const q = Math.round(flown[it.i] * 120) / 120;
        if (q === it.q) continue;
        it.q = q;
        if (q > 0) it.el.setAttribute("d", inkPartial(it.c.ink, q));
        flag(it.el, q > 0);
      }
      for (const it of words) {
        const on = penAt(it.n.ch) >= it.n.x0;
        if (on !== it.on) flag(it.el, (it.on = on));
      }

      // The words follow the stop; on a flight they change halfway.
      const c = seg.stay ? seg.i : t < 0.5 ? seg.i : seg.i + 1;
      if (c !== chapter) {
        chapter = c;
        el.dataset.step = String(c);
      }
      if (culm.current) culm.current.style.strokeDashoffset = String(1 - p);
    };

    // From here the pens are filled ink shapes rather than plain lines.
    for (const it of [...pens, ...flows]) it.el.classList.add("inked");

    const st = ScrollTrigger.create({
      trigger: sec,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress = self.progress;
        render();
      },
      onRefresh: (self) => {
        measure();
        progress = self.progress;
        render();
      },
    });
    progress = st.progress;
    render();

    // The opening island draws itself once the page has loaded.
    let raf = 0;
    const t0 = performance.now() + 250;
    const tick = (now: number) => {
      const k = clamp((now - t0) / 2600);
      intro = 1 - (1 - k) ** 2;
      render();
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    el.classList.add("is-ready");

    return () => {
      cancelAnimationFrame(raf);
      st.kill();
    };
  }, [still]);

  if (still) return <StoryStatic />;

  return (
    <section ref={section} className="story" aria-labelledby="story-title">
      <div ref={stage} className="story-stage" data-step="0">
        <div className="story-drawing" aria-hidden="true">
          <Drawing ref={svg} />
        </div>

        <div className="story-copy">
          <div className="story-text" data-for="0">
            <Chapter n={3}>The chain</Chapter>
            <h2 id="story-title" className="serif hero-title mt-4">
              {hero.title}
            </h2>
            <p className="hero-lede">{hero.lede}</p>
          </div>
          {chapters.map((ch, i) => (
            <div className="story-text" data-for={i + 1} key={ch.title}>
              <h3 className="serif chapter-title">{ch.title}</h3>
              <p className="chapter-body">{ch.body}</p>
              {ch.facts.length > 0 && (
                <dl className="chapter-facts">
                  {ch.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.value}</dt>
                      <dd>{f.label}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          ))}
        </div>

        {/* Progress, drawn as a bamboo culm gaining a node per chapter. */}
        <svg className="story-culm" viewBox="0 0 20 400" aria-hidden="true">
          <path d="M10 400L10 0" className="culm-track" />
          <path ref={culm} d="M10 400L10 0" pathLength={1} className="culm-fill" />
          {chapters.map((_, i) => {
            const y = 400 - ((i + 1) / (chapters.length + 1)) * 400;
            return <path key={i} d={`M3 ${y}L17 ${y}`} className="culm-node" data-node={i + 1} />;
          })}
        </svg>
      </div>

      <noscript>
        <StoryStatic />
      </noscript>
    </section>
  );
}
