"use client";

// A button that opens the browser's print dialog (for the course guide).

export default function PrintButton({ label = "Print this page" }: { label?: string }) {
  return (
    <button onClick={() => window.print()} className="btn-primary px-6 py-3">
      {label}
    </button>
  );
}
