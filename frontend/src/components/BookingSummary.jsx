import { formatBookingDate, isWeekendPricingDay } from "../utils";

export default function BookingSummary({ activity, date, slot, selection, contact }) {
  if (!activity) return null;
  const priceItem = selection ? activity.pricing?.[selection] : null;
  const weekend = date ? isWeekendPricingDay(date) : false;
  const total = priceItem ? (weekend ? priceItem.weekend : priceItem.weekday) : null;
  const packageLabel = selection
    ? activity.name === "Escape Rooms"
      ? `Group of ${selection}`
      : selection.replaceAll("_", " ")
    : "-";

  return (
    <div className="panel sticky">
      <h4>Booking Summary</h4>
      <div className="summary-row">
        <span>Activity</span>
        <strong>{activity.name}</strong>
      </div>
      <div className="summary-row">
        <span>Date</span>
        <strong>{formatBookingDate(date)}</strong>
      </div>
      <div className="summary-row">
        <span>Slot</span>
        <strong>{slot || "-"}</strong>
      </div>
      <div className="summary-row">
        <span>Package</span>
        <strong>{packageLabel}</strong>
      </div>
      <div className="summary-row">
        <span>Guest</span>
        <strong>{contact.name || "-"}</strong>
      </div>
      <div className="summary-row">
        <span>Pricing Rule</span>
        <strong>{date ? (weekend ? "Fri-Sun" : "Mon-Thu") : "-"}</strong>
      </div>
      <div className="summary-row total">
        <span>Total</span>
        <strong>{total != null ? `Rs. ${total}` : "-"}</strong>
      </div>
    </div>
  );
}
