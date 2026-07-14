export default function Logo() {
  return (
    <svg
      className="brand-logo"
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="24" height="24" rx="7" fill="url(#notiLogoGrad)" />
      <path
        d="M12 3.2c-.8 0-1.45.65-1.45 1.45v.42C8.5 5.66 7.2 7.5 7.2 9.6v3.75l-1.45 1.8v.7h12.5v-.7l-1.45-1.8V9.6c0-2.1-1.3-3.94-3.35-4.53v-.42c0-.8-.65-1.45-1.45-1.45Z"
        fill="#fff"
      />
      <path d="M10.15 16.85a1.85 1.85 0 0 0 3.7 0h-3.7Z" fill="#fff" />
      <circle cx="17.1" cy="6.3" r="2.5" fill="#fff" />
      <circle cx="17.1" cy="6.3" r="1.6" fill="#d97878" />
      <defs>
        <linearGradient
          id="notiLogoGrad"
          x1="0"
          y1="0"
          x2="24"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#7cc8e3" />
          <stop offset="1" stopColor="#2c7290" />
        </linearGradient>
      </defs>
    </svg>
  );
}
