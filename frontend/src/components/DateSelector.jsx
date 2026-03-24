import { addDays, formatBookingDate, todayDate } from "../utils";

export default function DateSelector({ value, onChange }) {
  const minDate = todayDate();
  const quickOptions = [
    { label: "Today", value: minDate },
    { label: "Tomorrow", value: addDays(minDate, 1) },
    { label: "This Weekend", value: addDays(minDate, ((6 - new Date(`${minDate}T00:00:00`).getDay()) + 7) % 7) }
  ];

  return (
    <div className="panel">
      <label className="label" htmlFor="booking-date">
        Select Date
      </label>
      <div className="date-quick-picks">
        {quickOptions.map((option) => (
          <button
            key={option.label}
            type="button"
            className={`date-chip ${value === option.value ? "selected" : ""}`}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <input
        id="booking-date"
        className="input"
        type="date"
        min={minDate}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <p className="muted date-helper">
        Book any future date. Selected: <strong>{formatBookingDate(value)}</strong>
      </p>
    </div>
  );
}
