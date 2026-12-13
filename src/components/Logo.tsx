type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
};

/**
 * sapastay lockup — "Gerbang Sapa" arch icon + lowercase Fraunces wordmark.
 * tone="dark" for light surfaces, tone="light" for forest/dark surfaces.
 */
export default function Logo({ tone = "dark", className }: LogoProps) {
  const onDark = tone === "light";
  return (
    <span className={`logo logo--${tone} ${className ?? ""}`}>
      <svg viewBox="0 0 240 240" aria-hidden="true" className="logo-mark">
        <path
          fill={onDark ? "#FAF9F6" : "#14532D"}
          d="M52 200V116a68 68 0 0 1 136 0v84H94L58 220l12-20Z"
        />
        <path
          fill={onDark ? "#14532D" : "#FAF9F6"}
          d="M78 200v-76a42 42 0 0 1 84 0v76Z"
        />
        <circle cx="120" cy="112" r="16" fill="#E07A5F" />
      </svg>
      <span className="logo-word">
        sapa<span className="logo-word-accent">stay</span>
      </span>
    </span>
  );
}
