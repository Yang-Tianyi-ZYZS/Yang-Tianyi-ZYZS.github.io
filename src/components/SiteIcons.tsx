type IconProps = {
  className?: string;
};

/** One BCG beat: small H, I notch, sharp J, deep K, recovery L. */
export function BcgBeatIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M1 13h3.2l1.6-4.2 1.7 7.4 2.5-12.4 2.7 16.2 2.4-9.6 1.6 2.6H23"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Phone with a heart: digital health, not a pulse trace. */
export function DigitalHealthIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="7"
        y="2.5"
        width="10"
        height="19"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M11 18.5h2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M12 15.4c-2.2-1.5-3.6-2.6-3.6-4.1a2 2 0 0 1 3.6-1.2 2 2 0 0 1 3.6 1.2c0 1.5-1.4 2.6-3.6 4.1Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

