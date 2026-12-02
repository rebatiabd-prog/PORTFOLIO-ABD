interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "h-6 w-auto" }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 96 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Dynamic sweeping R */}
      <path
        d="M 10.5 6 H 54.5 C 68 6 76 12.5 76 22.5 C 76 27.5 75 32 73 36 Q 36.5 42.5 3.5 74 L 22.5 31.5 H 50.5 C 56 31.5 59.5 28.8 59.5 25 C 59.5 21.2 56 18.5 50.5 18.5 H 20.5 L 10.5 6 Z"
        fill="currentColor"
      />
      {/* Geometric A with parallel negative-space crown & floating crossbar */}
      <path
        d="M 28.2 74 L 44.3 49.9 Q 57.1 43.6 70.3 40.8 L 92.6 74 H 76.1 L 72.4 68.5 H 52.4 L 56.7 62 H 68.1 L 60.4 50.5 L 44.7 74 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BrandLockup({ className = "h-6 w-auto" }: BrandLogoProps) {
  return (
    <svg
      viewBox="46 56 550 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="REBATI ABD"
      className={className}
    >
      {/* Monogram RA */}
      <g transform="translate(46, 52) scale(1.2)" fill="currentColor">
        <path d="M 9 6 H 53 C 66.5 6 74.5 12.5 74.5 22.5 C 74.5 27.5 73.5 32 71.5 36 Q 35 42.5 2 74 L 21 31.5 H 49 C 54.5 31.5 58 28.8 58 25 C 58 21.2 54.5 18.5 49 18.5 H 19 L 9 6 Z" />
        <path d="M 26.7 74 L 42.8 49.9 Q 55.6 43.6 68.8 40.8 L 91.1 74 H 74.6 L 70.9 68.5 H 50.9 L 55.2 62 H 66.6 L 58.9 50.5 L 43.2 74 Z" />
      </g>

      {/* Hairline Divider */}
      <rect x="184" y="64" width="2" height="72" rx="1" fill="currentColor" fillOpacity="0.32" />

      {/* Custom Geometric Wordmark: REBATI ABD */}
      <g fill="currentColor" fillRule="evenodd">
        <path d="M 212 78 H 234 C 241.5 78 246 82.8 246 90.5 C 246 97.8 241.8 102.3 235 103 L 247.5 122 H 238.5 L 227 103.5 H 219.5 V 122 H 212 Z M 219.5 85.2 V 96.3 H 233 C 236.5 96.3 238.5 94.2 238.5 90.7 C 238.5 87.2 236.5 85.2 233 85.2 Z" />
        <path d="M 258 78 H 289 V 85.2 H 265.5 V 96.4 H 286 V 103.6 H 265.5 V 114.8 H 289 V 122 H 258 Z" />
        <path d="M 301 78 H 323 C 330 78 334 82 334 88.8 C 334 93.8 331.4 97.2 327.2 98.8 C 332.4 100.3 335.5 104.2 335.5 110 C 335.5 117.5 330.5 122 322.5 122 H 301 Z M 308.5 85 V 95.8 H 321.5 C 324.8 95.8 326.6 93.9 326.6 90.4 C 326.6 86.9 324.8 85 321.5 85 Z M 308.5 102.5 V 115 H 322 C 325.8 115 327.8 112.9 327.8 108.8 C 327.8 104.7 325.8 102.5 322 102.5 Z" />
        <path d="M 358.5 78 H 368.5 L 381.5 122 H 373.7 L 370.3 110.5 H 356.7 L 353.3 122 H 345.5 Z M 363.5 87.5 L 358.8 103.5 H 368.2 Z" />
        <path d="M 390 78 H 422 V 85.2 H 409.8 V 122 H 402.2 V 85.2 H 390 Z" />
        <path d="M 433 78 H 440.5 V 122 H 433 Z" />
        <path d="M 479 78 H 489 L 502 122 H 494.2 L 490.8 110.5 H 477.2 L 473.8 122 H 466 Z M 484 87.5 L 479.3 103.5 H 488.7 Z" />
        <path d="M 514 78 H 536 C 543 78 547 82 547 88.8 C 547 93.8 544.4 97.2 540.2 98.8 C 545.4 100.3 548.5 104.2 548.5 110 C 548.5 117.5 543.5 122 535.5 122 H 514 Z M 521.5 85 V 95.8 H 534.5 C 537.8 95.8 539.6 93.9 539.6 90.4 C 539.6 86.9 537.8 85 534.5 85 Z M 521.5 102.5 V 115 H 535 C 538.8 115 540.8 112.9 540.8 108.8 C 540.8 104.7 538.8 102.5 535 102.5 Z" />
        <path d="M 560 78 H 575.5 C 587.5 78 594 86.5 594 100 C 594 113.5 587.5 122 575.5 122 H 560 Z M 567.5 85.2 V 114.8 H 575.2 C 582.5 114.8 586.3 109.5 586.3 100 C 586.3 90.5 582.5 85.2 575.2 85.2 Z" />
      </g>
    </svg>
  );
}
