import React from "react";

export function PinasLogo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="14" fill="#b3001f" />
      <path d="M0 30C12 24 36 24 48 30V38C48 43.5228 43.5228 48 38 48H10C4.47715 48 0 43.5228 0 38V30Z" fill="#006d41" />
      <circle cx="24" cy="20" r="8" fill="#ffc928" />
      <path
        d="M24 8L25.6 11.8L29.7 10.6L28.3 14.5L32.4 16L29.3 18.8L31.8 22.3L27.7 22.8L27.7 27L24 24.8L20.3 27L20.3 22.8L16.2 22.3L18.7 18.8L15.6 16L19.7 14.5L18.3 10.6L22.4 11.8L24 8Z"
        fill="#ffc928"
        opacity="0.45"
      />
      <path
        d="M16 33.5H32L30.2 40.5C29.9 41.4 29.1 42 28.2 42H19.8C18.9 42 18.1 41.4 17.8 40.5L16 33.5Z"
        fill="#ffffff"
      />
      <path d="M20 33.5L21.5 28.5H26.5L28 33.5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.696c1.02.57 1.83.844 2.806.844 3.18 0 5.767-2.588 5.768-5.766.001-3.182-2.587-5.767-5.768-5.767zm0-2.172c4.418 0 8 3.582 8 8 0 4.418-3.582 8-8 8-1.42 0-2.73-.37-3.87-1.02l-4.16 1.09 1.11-4.04c-.73-1.19-1.08-2.56-1.08-4.03 0-4.418 3.582-8 8-8z" />
    </svg>
  );
}
