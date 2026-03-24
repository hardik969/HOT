import { generateAllSlots, isPastSlot } from "../utils";

export default function SlotSelector({
  activity,
  date,
  availableSlots,
  selectedSlot,
  onSelect,
  loading
}) {
  if (!activity || !date) return null;

  const allSlots = generateAllSlots(activity.slotConfig);

  return (
    <div className="panel">
      <div className="panel-header">
        <h4>Pick a Slot</h4>
        {loading && <span className="muted">Loading slots...</span>}
      </div>
      <div className="slot-grid">
        {allSlots.map((slot) => {
          const past = isPastSlot(date, slot);
          const available = availableSlots.includes(slot);
          const disabled = past || !available;
          const stateClass = past ? "past" : available ? "available" : "booked";
          const selected = selectedSlot === slot;

          return (
            <button
              key={slot}
              type="button"
              disabled={disabled}
              className={`slot-btn ${stateClass} ${selected ? "selected" : ""}`}
              onClick={() => onSelect(slot)}
            >
              {slot}
            </button>
          );
        })}
      </div>
      <div className="slot-legend">
        <span><i className="legend available" /> Available</span>
        <span><i className="legend booked" /> Booked</span>
        <span><i className="legend past" /> Past</span>
      </div>
    </div>
  );
}
