import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Stroke({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function IconArrowRight(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </Stroke>
  );
}

export function IconArrowUpRight(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </Stroke>
  );
}

export function IconArrowUp(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M12 19V5" />
      <path d="m6 11 6-6 6 6" />
    </Stroke>
  );
}

export function IconCopy(props: IconProps) {
  return (
    <Stroke {...props}>
      <rect x="8" y="8" width="13" height="13" rx="2" />
      <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1" />
    </Stroke>
  );
}

export function IconMail(props: IconProps) {
  return (
    <Stroke {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </Stroke>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </Stroke>
  );
}

export function IconClose(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M6 6 18 18" />
      <path d="M18 6 6 18" />
    </Stroke>
  );
}

export function IconChevronLeft(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="m14.5 6-6 6 6 6" />
    </Stroke>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="m9.5 6 6 6-6 6" />
    </Stroke>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Stroke>
  );
}

export function IconMapPin(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </Stroke>
  );
}

export function IconSparkles(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M12 3.5 13.7 8l4.5 1.7-4.5 1.7L12 15.9l-1.7-4.5L5.8 9.7 10.3 8 12 3.5Z" />
      <path d="M18.5 15.5 19.3 18l2.5.8-2.5.8-.8 2.5-.8-2.5-2.5-.8 2.5-.8.8-2.5Z" />
    </Stroke>
  );
}

export function IconCode(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="m9 8-4 4 4 4" />
      <path d="m15 8 4 4-4 4" />
    </Stroke>
  );
}

export function IconServer(props: IconProps) {
  return (
    <Stroke {...props}>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </Stroke>
  );
}

export function IconMonitor(props: IconProps) {
  return (
    <Stroke {...props}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8" />
      <path d="M12 16v4" />
    </Stroke>
  );
}

export function IconWrench(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M14.5 6.5a4 4 0 0 0 5.2 5.2l-8.6 8.6a2.4 2.4 0 0 1-3.4-3.4l8.6-8.6a4 4 0 0 1-1.8-1.8Z" />
      <path d="m4.5 4.5 2.4 2.4" />
    </Stroke>
  );
}

export function IconTerminal(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="m5 8 4 4-4 4" />
      <path d="M12 16h7" />
    </Stroke>
  );
}

export function IconGithub(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

export function IconLinkedin(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.9H4.96V9.33h2.97v9.57ZM6.45 8.02a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.46 10.88h-2.96v-4.66c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.74H9.65V9.33h2.84v1.31h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.58 1.97 3.58 4.53v5.27Z" />
    </svg>
  );
}

export function IconInstagram(props: IconProps) {
  return (
    <Stroke {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </Stroke>
  );
}

export function IconSun(props: IconProps) {
  return (
    <Stroke {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </Stroke>
  );
}

export function IconMoon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M20.4 15.1A8.5 8.5 0 0 1 8.9 3.6 8.5 8.5 0 1 0 20.4 15.1Z" />
    </Stroke>
  );
}

export function IconMessageCircle(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M20.2 11.5a8.2 8.2 0 0 1-8.2 8.2 8.4 8.4 0 0 1-3.8-.9L3 20l1.3-4.8a8.2 8.2 0 1 1 15.9-3.7Z" />
      <path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" />
    </Stroke>
  );
}

export function IconUser(props: IconProps) {
  return <Stroke {...props}><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></Stroke>;
}

export function IconFolder(props: IconProps) {
  return <Stroke {...props}><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /><path d="M3 10h18" /></Stroke>;
}

export function IconLightbulb(props: IconProps) {
  return <Stroke {...props}><path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.7-1.2 1.4-1.3 2.5h-4.4c-.1-1.1-.5-1.8-1.3-2.5Z" /></Stroke>;
}

export function IconHistory(props: IconProps) {
  return <Stroke {...props}><path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" /><path d="M3 3v5h5M12 7v5l3 2" /></Stroke>;
}

export function IconContact(props: IconProps) {
  return <Stroke {...props}><rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="9" r="2.5" /><path d="M8 17a4 4 0 0 1 8 0" /></Stroke>;
}

export function NavigationIcon({ id }: { id: string }) {
  const props = { className: "h-5 w-5", "aria-hidden": true as const };
  switch (id) {
    case "about": return <IconUser {...props} />;
    case "projects": return <IconFolder {...props} />;
    case "skills": return <IconLightbulb {...props} />;
    case "journey": return <IconHistory {...props} />;
    case "contact": return <IconContact {...props} />;
    default: return <IconCode {...props} />;
  }
}
