"use client";

import { useEffect, useState } from "react";
import { storyChapters as chapters, storyIntro as hero } from "@/content/story";
import { Chapter } from "@/components/Chapter";
import { stops } from "./scene";
import { Drawing } from "./Drawing";

/**
 * The same story without motion: each chapter with its island, fully drawn.
 * Used for reduced motion and when scripts do not run (plain lines then).
 */
export function StoryStatic() {
  // Pen strokes are worked out in the browser; the server sends plain lines.
  const [ink, setInk] = useState(false);
  useEffect(() => setInk(true), []);
  return (
    <section className="story-static" aria-labelledby="story-title-still">
      {[null, ...chapters].map((ch, i) => (
        <div key={i} className="static-chapter">
          <div className="static-copy">
            {ch === null ? (
              <>
                <Chapter n={3}>The chain</Chapter>
                <h2 id="story-title-still" className="serif hero-title mt-4">
                  {hero.title}
                </h2>
                <p className="hero-lede">{hero.lede}</p>
              </>
            ) : (
              <>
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
              </>
            )}
          </div>
          <Drawing frame={stops[i]} mode={ink ? "ink" : "line"} className="drawing drawing-still" />
        </div>
      ))}
    </section>
  );
}
