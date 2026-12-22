export default function LanguageFlag({ locale }: { locale: string }) {
  return (
    <svg className="language-flag-icon" viewBox="0 0 30 20" aria-hidden="true" focusable="false">
      {locale === 'ar' ? (
        <>
          <rect width="30" height="20" fill="#006858" />
          <text x="15" y="13" textAnchor="middle" fontSize="16" fill="white">
            ع
          </text>
        </>
      ) : locale === 'da' ? (
        <>
          <path fill="#c8102e" d="M0 0h30v20H0z" />
          <path stroke="#fff" strokeWidth="3" d="M10 0v20M0 10h30" />
        </>
      ) : locale === 'sv' ? (
        <>
          <path fill="#006aa7" d="M0 0h30v20H0z" />
          <path stroke="#fecc00" strokeWidth="3.5" d="M10 0v20M0 10h30" />
        </>
      ) : locale === 'fr' ? (
        <>
          <path fill="#fff" d="M0 0h30v20H0z" />
          <path fill="#0055a4" d="M0 0h10v20H0z" />
          <path fill="#ef4135" d="M20 0h10v20H20z" />
        </>
      ) : locale === 'de' ? (
        <>
          <path fill="#000" d="M0 0h30v7H0z" />
          <path fill="#dd0000" d="M0 7h30v6H0z" />
          <path fill="#ffce00" d="M0 13h30v7H0z" />
        </>
      ) : locale === 'es' ? (
        <>
          <path fill="#aa151b" d="M0 0h30v20H0z" />
          <path fill="#f1bf00" d="M0 5h30v10H0z" />
        </>
      ) : (
        <>
          <path fill="#012169" d="M0 0h30v20H0z" />
          <path stroke="#fff" strokeWidth="4" d="M0 0l30 20M30 0L0 20" />
          <path stroke="#c8102e" strokeWidth="1.5" d="M0 0l30 20M30 0L0 20" />
          <path stroke="#fff" strokeWidth="7" d="M15 0v20M0 10h30" />
          <path stroke="#c8102e" strokeWidth="4" d="M15 0v20M0 10h30" />
        </>
      )}
    </svg>
  );
}
