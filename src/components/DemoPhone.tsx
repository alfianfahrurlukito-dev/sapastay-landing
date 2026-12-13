"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Logo from "./Logo";
import { useLang } from "./I18n";
import { DEMO_PROPERTY } from "@/lib/site";

type Msg = {
  from: "guest" | "sapastay";
  text: string;
  chip?: string;
  pinAddr?: string;
};

/**
 * Live-chat case study: a guest conversation plays on its own —
 * question, typing indicator, sapastay answer, repeat — then loops.
 * With reduced motion the full conversation renders statically.
 */
export default function DemoPhone() {
  const { t } = useLang();
  const conversation = t.demo.conversation as unknown as Msg[];
  const [phase, setPhase] = useState(1);
  const [still, setStill] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Scroll the fixed-height chat to the newest bubble, like WhatsApp.
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: still ? "auto" : "smooth" });
  }, [phase, still]);

  // Timeline slots: each guest message is one slot; each sapastay reply
  // is preceded by a "typing" slot.
  const slots = useMemo(() => {
    const out: Array<{ type: "typing" } | { type: "msg"; index: number }> = [];
    conversation.forEach((msg, index) => {
      if (msg.from === "sapastay") out.push({ type: "typing" });
      out.push({ type: "msg", index });
    });
    return out;
  }, [conversation]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    const cycle = slots.length + 2; // +1 hold at the end, then loop
    const id = setInterval(() => setPhase((p) => (p >= cycle ? 1 : p + 1)), 1500);
    return () => clearInterval(id);
  }, [slots.length]);

  return (
    <div className="demo-grid">
      <div className="demo-questions">
        <ul className="demo-bullets">
          {t.demo.bullets.map((bullet) => (
            <li key={bullet}>
              <span className="demo-bullet-dot" aria-hidden="true" />
              {bullet}
            </li>
          ))}
        </ul>
        <p className="demo-note">{t.demo.note}</p>
      </div>

      <div className="phone phone--demo" role="img" aria-label={t.demo.aria}>
        <div className="wa">
          <div className="wa-head">
            <span className="wa-ava">
              <Logo tone="light" />
            </span>
            <div>
              <b>{DEMO_PROPERTY.name}</b>
              <span>{t.demo.headerSub}</span>
            </div>
          </div>
          <div className="wa-body" aria-hidden="true" ref={bodyRef}>
            <span className="wa-day">{t.hero.phone.day}</span>
            {slots.map((slot, slotIndex) => {
              if (slot.type === "typing") {
                if (still || phase !== slotIndex + 1) return null;
                return (
                  <div className="bubble out typing-pop" key={`t-${slotIndex}`}>
                    <span className="who">sapastay</span>
                    <span className="typing-dots"><i /><i /><i /></span>
                  </div>
                );
              }
              const msg = conversation[slot.index];
              const visible = still || phase > slotIndex;
              if (!visible) return null;
              return (
                <div className={`bubble ${msg.from === "guest" ? "in" : "out"} pop`} key={`m-${slot.index}`}>
                  {msg.from === "sapastay" && <span className="who">sapastay</span>}
                  {msg.text}
                  {msg.pinAddr && (
                    <span className="pin-chip">
                      <span className="pin-dot" />
                      <span>
                        {DEMO_PROPERTY.name}
                        <small>{msg.pinAddr}</small>
                      </span>
                    </span>
                  )}
                  {msg.chip && (
                    <a
                      className="cta-chip"
                      href={DEMO_PROPERTY.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {msg.chip}
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
