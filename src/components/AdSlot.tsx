import React from 'react';

interface AdSlotProps {
  /** Logical placement identifier (e.g. "tool-below-widget", "tool-mid-guide"). */
  slot: string;
  /** Layout format to reserve CLS-safe height once AdSense is activated. */
  format?: 'horizontal' | 'rectangle';
  className?: string;
}

const PUBLISHER_ID = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim() || '';

/**
 * CLS-safe ad slot container.
 * Remains completely inert (renders nothing) until NEXT_PUBLIC_ADSENSE_PUBLISHER_ID
 * is configured after AdSense approval, avoiding empty placeholder boxes during review.
 */
export default function AdSlot({ slot, format = 'horizontal', className = '' }: AdSlotProps) {
  if (!PUBLISHER_ID) {
    return null;
  }

  const minHeightClass = format === 'rectangle' ? 'min-h-[250px]' : 'min-h-[90px] sm:min-h-[100px]';

  return (
    <aside
      aria-label="Advertisement"
      data-ad-placement={slot}
      className={`w-full max-w-4xl mx-auto flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-slate-50/40 px-4 py-3 ${minHeightClass} ${className}`}
    >
      <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-2">
        Advertisement
      </span>
      <div className="w-full flex justify-center overflow-hidden" data-ad-client={PUBLISHER_ID} data-ad-slot={slot} />
    </aside>
  );
}
