"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { useLang } from "./I18n";

/**
 * Auto-playing WhatsApp conversation for the hero.
 * Cycles: guest question -> typing -> sapastay answer -> follow-up -> reply.
 * With reduced motion it renders the full conversation statically.
 */
export default function HeroPhone() {
  const { t } = useLang();
  const p = t.hero.phone;
  const [phase, setPhase] = useState(2);
  const [still, setStill] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Keep the newest bubble in view inside the fixed-height phone frame,
  // so the layout around it never moves.
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: still ? "auto" : "smooth" });
  }, [phase, still]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    const id = setInterval(
      () => setPhase((ph) => (ph >= 6 ? 2 : ph + 1)),
      1500,
    );
    return () => clearInterval(id);
  }, []);

  const show = (step: number) => still || phase >= step;

  return (
    <div className="phone" role="img" aria-label="Example WhatsApp conversation where sapastay answers a guest about parking, location and late check-in.">
      <div className="wa">
        <div className="wa-head">
          <span className="wa-ava">
            <Logo tone="light" />
          </span>
          <div>
            <b>Villa Arunika — Ubud</b>
            <span>{p.headerSub}</span>
          </div>
        </div>
        <div className="wa-body" aria-hidden="true" ref={bodyRef}>
          <span className="wa-day">{p.day}</span>

          {show(0) && (
            <div className="bubble in pop" key="g1">
              {p.g1}
            </div>
          )}

          {!still && phase === 1 && (
            <div className="bubble out typing-pop" key="typing">
              <span className="who">sapastay</span>
              <span className="typing-dots"><i /><i /><i /></span>
            </div>
          )}

          {show(2) && (
            <div className="bubble out pop" key="a1">
              <span className="who">sapastay</span>
              {p.a1}
              <span className="pin-chip">
                <span className="pin-dot" />
                <span>
                  {p.pinName}
                  <small>{p.pinAddr}</small>
                </span>
              </span>
              <span className="cta-chip">{p.pinChip}</span>
            </div>
          )}

          {show(3) && (
            <div className="bubble in pop" key="g2">
              {p.g2}
            </div>
          )}

          {show(4) && (
            <div className="bubble out pop" key="a2">
              <span className="who">sapastay</span>
              {p.a2}
              <span className="bubble-note">{p.note}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
