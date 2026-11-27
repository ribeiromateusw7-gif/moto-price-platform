type GearIconProps = {
  size?: number;
  className?: string;
};

export default function GearIcon({ size = 20, className }: GearIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      focusable="false"
    >
      <path
        d="M10.15 2.7h3.7l.65 2.05c.55.2 1.05.48 1.5.83l2.12-.7 1.85 3.2-1.48 1.65c.13.6.13 1.2 0 1.8l1.48 1.65-1.85 3.2-2.12-.7c-.45.35-.95.63-1.5.83l-.65 2.05h-3.7L9.5 16.5c-.55-.2-1.05-.48-1.5-.83l-2.12.7-1.85-3.2 1.48-1.65a4.9 4.9 0 0 1 0-1.8L4.03 8.07l1.85-3.2 2.12.7c.45-.35.95-.63 1.5-.83l.65-2.05Z"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10.63" r="2.18" stroke="currentColor" strokeWidth="1.55" />
    </svg>
  );
}
