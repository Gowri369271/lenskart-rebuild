/**
 * Geometric infinity-eyeglasses brand mark inspired by modern optical icons.
 * Kept clean and minimal for the hackathon reconstruction demo.
 */
export default function BrandMark({ className = 'w-11 h-7', wordmark = false }) {
  return (
    <span className="inline-flex items-center gap-2 select-none">
      <svg
        viewBox="0 0 56 26"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M15.5 4.5C9.7 4.5 5 8.6 5 13.5C5 18.4 9.7 22 15.5 22C21.2 22 25.1 17.8 28 13.5C30.9 9.2 34.8 4.5 40.5 4.5C46.3 4.5 51 8.6 51 13.5C51 18.4 46.3 22 40.5 22C34.8 22 30.9 17.8 28 13.5C25.1 9.2 21.2 4.5 15.5 4.5Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="15.5" cy="13.5" r="5.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="40.5" cy="13.5" r="5.2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M2.5 11.5H5.4M50.6 11.5H53.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      {wordmark && (
        <span className="text-[17px] font-semibold tracking-[0.04em] lowercase">
          lenskart <span className="text-[9px] font-medium uppercase tracking-[0.14em] opacity-55">demo</span>
        </span>
      )}
    </span>
  );
}
