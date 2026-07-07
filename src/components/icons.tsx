import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

// All icons share a 24x24 viewbox and inherit color via currentColor.
function base(props: IconProps) {
  return {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export function Hammer(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M14 6l4 4M17.5 6.5l-3-3-4 4 3 3zM11.5 10.5 4 18l2 2 7.5-7.5" />
    </svg>
  );
}

export function Wrench(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M15.5 6.5a4 4 0 0 0-5.3 5.1L4 17.8V20h2.2l6.2-6.2a4 4 0 0 0 5.1-5.3l-2.5 2.5-2-2 2.5-2.5z" />
    </svg>
  );
}

export function Bolt(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />
    </svg>
  );
}

export function Tile(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
    </svg>
  );
}

export function Roller(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 4h13v6H4zM17 6h3v4h-6v3h-1M11 13v3H9v5h4v-5h-2" />
    </svg>
  );
}

export function Door(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 3h10a1 1 0 0 1 1 1v17H6zM4 21h16" />
      <path d="M13.5 12h.01" />
    </svg>
  );
}

export function Package(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5 12 12l9-4.5M12 12v9" />
    </svg>
  );
}

export function Level(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M2 9h20v6H2z" />
      <circle cx="12" cy="12" r="1.5" />
      <path d="M6 9v2M18 9v2" />
    </svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 3h3l1.6 4-2 1.2a12 12 0 0 0 5.2 5.2l1.2-2 4 1.6V20a1 1 0 0 1-1 1A16 16 0 0 1 3 5a1 1 0 0 1 1-1" />
    </svg>
  );
}

export function Mail(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3 5h18v14H3zM3 6.5l9 6.5 9-6.5" />
    </svg>
  );
}

export function MapPin(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 21s7-5.6 7-11a7 7 0 0 0-14 0c0 5.4 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function Clock(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function Instagram(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

export function Facebook(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6.5v3H9v9h3v-9h2.5l.5-3H12V6.5a.5.5 0 0 1 .5-.5H15z" />
    </svg>
  );
}

export function WhatsApp(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3a9 9 0 0 0-7.7 13.7L3 21l4.5-1.2A9 9 0 1 0 12 3z" />
      <path d="M8.8 8.2c-.3 0-.6.1-.8.4-.3.3-.9.9-.9 2.1s.9 2.4 1.1 2.6c.1.2 1.8 2.9 4.5 3.9 2.2.9 2.7.7 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.9-.5c-.4-.2-.9-.4-1.1-.5-.2 0-.4-.1-.6.2l-.6.9c-.1.1-.3.2-.5.1s-1-.4-1.9-1.2c-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5l.4-.5c.1-.2.1-.3.2-.5s0-.4 0-.5l-.7-1.7c-.2-.5-.4-.4-.6-.4z" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function Camera(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h3l1.5-2h7L17 7h3v12H4z" />
      <circle cx="12" cy="13" r="3.2" />
    </svg>
  );
}

export function Star(props: IconProps) {
  return (
    <svg {...base({ fill: "currentColor", stroke: "none", ...props })}>
      <path d="M12 3l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7L7 21.5l1-5.7-4.1-4 5.7-.8z" />
    </svg>
  );
}

export function Check(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
