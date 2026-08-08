"use client";

export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn-primary">
      Download CV (Print / Save as PDF)
    </button>
  );
}
