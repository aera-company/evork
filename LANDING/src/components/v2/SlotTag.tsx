import { showSlots, slots, type Slot, type SlotKey } from "@/content/slots";

/** Marks a provisional composition with the media it is waiting for. */
export function SlotTag({ slot, label, pending, className = "" }: { slot: SlotKey; label: string; pending: string; className?: string }) {
  const s: Slot = slots[slot];
  if (s.src || s.video || s.clips?.length || !showSlots) return null;
  return (
    <p className={`slot-tag data ${className}`}>
      <i aria-hidden="true" />
      <span>
        {pending}: {label}
      </span>
      <span className="slot-tag__spec">
        {s.id} · {s.spec}
      </span>
    </p>
  );
}
