import { FigmaLogo } from "./FigmaLogo"

export function FlutterLogo() {
  return (
    <svg viewBox="0 0 24 24" width="56%" height="56%" aria-hidden="true">
      <path d="M14.314 0L2.3 12l3.7 3.7L21.684 0h-7.37z" fill="#54C5F8" />
      <path d="M14.314 11.072L7.857 17.53l3.68 3.68 10.16-10.138h-7.383z" fill="#54C5F8" />
      <path d="M11.537 21.21L14.327 24H21.7l-6.47-6.47-3.693 3.68z" fill="#01579B" />
      <path d="M7.857 17.53l3.68 3.68 3.68-3.68-3.68-3.68-3.68 3.68z" fill="#29B6F6" />
    </svg>
  )
}

export function DartLogo() {
  return (
    <svg viewBox="0 0 24 24" width="56%" height="56%" aria-hidden="true">
      <path d="M4.8 4.8h11.4L20.4 9v8.4h-3L4.8 4.8z" fill="#2BB7F6" />
      <path d="M4.8 4.8L16.2 4.8 11.4 9.6 4.8 4.8z" fill="#00D2B8" />
      <path d="M4.8 4.8v11.4L9 20.4h8.4v-3L4.8 4.8z" fill="#0175C2" />
      <path d="M17.4 17.4h3l-3 3H9l8.4-3z" fill="#01579B" />
    </svg>
  )
}

export function ReactLogo() {
  return (
    <svg viewBox="-11.5 -10.232 23 20.464" width="62%" height="62%" aria-hidden="true">
      <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1.05" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  )
}

export function FirebaseLogo() {
  return (
    <svg viewBox="0 0 24 24" width="54%" height="54%" aria-hidden="true">
      <path d="M4.6 18.5L6.8 3.6c.1-.6.9-.8 1.2-.3l2.9 5.5-6.3 9.7z" fill="#FFA000" />
      <path d="M4.6 18.5l8-7.7-2.2-4.2c-.3-.5-1-.5-1.3 0L4.6 18.5z" fill="#F57C00" />
      <path d="M17.2 6.8c.4-.4 1-.2 1.1.3l1.7 11.4-7.8 4.4c-.4.2-.9.2-1.3 0L4.6 18.5 17.2 6.8z" fill="#FFCA28" />
    </svg>
  )
}

export function GitLogo() {
  return (
    <svg viewBox="0 0 24 24" width="60%" height="60%" aria-hidden="true">
      <path
        d="M21.62 11.108l-8.73-8.729a1.292 1.292 0 0 0-1.823 0L9.257 4.19l2.299 2.3a1.532 1.532 0 0 1 1.939 1.95l2.214 2.217a1.53 1.53 0 0 1 1.583 2.531 1.534 1.534 0 0 1-2.12-.003 1.535 1.535 0 0 1-.333-1.664l-2.065-2.066v5.436a1.534 1.534 0 0 1 .404 2.536 1.534 1.534 0 0 1-2.168-2.168c.14-.14.307-.246.484-.318V9.45a1.533 1.533 0 0 1-.832-2.008L8.397 5.17 2.38 11.186a1.292 1.292 0 0 0 0 1.824l8.73 8.729a1.292 1.292 0 0 0 1.823 0l8.687-8.687a1.292 1.292 0 0 0 0-1.824z"
        fill="#F05032"
      />
    </svg>
  )
}

export function ApiLogo() {
  return (
    <svg viewBox="0 0 24 24" width="60%" height="60%" fill="none" aria-hidden="true">
      <path
        d="M7 5.5C5.6 5.5 5 6.2 5 7.5v2.7c0 1-.6 1.6-1.5 1.8.9.2 1.5.8 1.5 1.8v2.7c0 1.3.6 2 2 2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 5.5c1.4 0 2 .7 2 2v2.7c0 1 .6 1.6 1.5 1.8-.9.2-1.5.8-1.5 1.8v2.7c0 1.3-.6 2-2 2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.2" cy="12" r="1.4" fill="currentColor" />
      <circle cx="14.8" cy="9" r="1.4" fill="currentColor" />
      <circle cx="14.8" cy="15" r="1.4" fill="currentColor" />
      <path d="M10.4 11.3l3.2-1.7M10.4 12.7l3.2 1.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function ToolLogo({ mark }: { mark: string }) {
  switch (mark) {
    case "flutter":
      return <FlutterLogo />
    case "dart":
      return <DartLogo />
    case "react":
      return <ReactLogo />
    case "firebase":
      return <FirebaseLogo />
    case "figma":
      return <FigmaLogo />
    case "git":
      return <GitLogo />
    case "api":
      return <ApiLogo />
    default:
      return <>{mark}</>
  }
}
