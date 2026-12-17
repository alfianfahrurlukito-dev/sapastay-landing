"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Props = {
  text: string;
  /** True while this reply is the newest thing arriving in the chat. */
  active: boolean;
  /** Called as new tokens render, so a scroll container can follow the stream. */
  onTick?: () => void;
};

/**
 * Token-by-token reveal for sapastay replies: words arrive in sequence like a
 * streaming assistant, with a small caret while it writes. When inactive (or
 * under reduced motion) the complete reply is rendered as plain settled text,
 * so the final transcript never depends on animation.
 */
export default function StreamingText({ text, active, onTick }: Props) {
  const tokens = useMemo(() => text.match(/\S+\s*/g) ?? [text], [text]);
  const [count, setCount] = useState(active ? 0 : tokens.length);
  const [still, setStill] = useState(false);
  const onTickRef = useRef(onTick);
  onTickRef.current = onTick;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setStill(mq.matches);
      if (mq.matches) setCount(tokens.length);
    };
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, [tokens.length]);

  useEffect(() => {
    if (!active) return;
    if (still) {
      setCount(tokens.length);
      return;
    }
    setCount(0);
    if (tokens.length === 0) return;
    // Short replies finish in under a second; longer ones cap around ~1.3s.
    const per = Math.max(24, Math.min(90, 1300 / tokens.length));
    const id = setInterval(() => {
      setCount((current) => {
        if (current >= tokens.length) {
          clearInterval(id);
          return current;
        }
        return current + 1;
      });
    }, per);
    return () => clearInterval(id);
  }, [active, still, tokens]);

  useEffect(() => {
    if (active) onTickRef.current?.();
  }, [count, active]);

  const shown = active ? tokens.slice(0, count).join("") : text;
  const streaming = active && !still && count < tokens.length;

  return (
    <span className="stream-text">
      {shown}
      {streaming && <span className="stream-caret" aria-hidden="true" />}
    </span>
  );
}
