import { useId } from "react";

/**
 * The Yerni mark, traced from public/images/logo/brandmark-t.png.
 * Four separate pieces so they can be animated independently.
 */
export default function YMark({ className, title }: { className?: string; title?: string }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3d9be9" />
          <stop offset="1" stopColor="#1f5fd6" />
        </linearGradient>
        <linearGradient id={`${id}t`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#45c9c1" />
          <stop offset="1" stopColor="#177f86" />
        </linearGradient>
        <linearGradient id={`${id}o`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdb02a" />
          <stop offset="1" stopColor="#f77f16" />
        </linearGradient>
      </defs>
      <path
        className="y-stem"
        fill={`url(#${id}o)`}
        d="M120 106 Q124 108 124 116 L124 151 Q124 158 118 163 L88 187 Q80 192 80 182 L80 146 Q80 138 86 133 Z"
      />
      <path
        className="y-blue"
        fill={`url(#${id}b)`}
        d="M14 46 Q14 36 23 42 L84 87 Q99 99 99 116 L99 125 Q99 140 85 133 L28 99 Q14 90 14 74 Z"
      />
      <path
        className="y-teal"
        fill={`url(#${id}t)`}
        d="M186 46 Q186 36 177 42 L110 91 Q99 99 99 116 L99 125 Q99 140 113 133 L171 99 Q186 90 186 74 Z"
      />
      <circle className="y-dot" fill={`url(#${id}o)`} cx="100" cy="38" r="19" />
    </svg>
  );
}
