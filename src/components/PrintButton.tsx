"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90 print:hidden"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 6V2h8v4" />
        <rect x="2" y="6" width="12" height="6" rx="1" />
        <path d="M4 10h8v4H4z" fill="var(--accent)" />
      </svg>
      Print / Save as PDF
    </button>
  );
}
