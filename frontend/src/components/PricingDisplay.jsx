import { formatBookingDate, isWeekendPricingDay } from "../utils";

const displayName = (activity, key) => {
  if (activity.name === "Escape Rooms") return `Group of ${key}`;
  return key.replaceAll("_", " ");
};

export default function PricingDisplay({ activity, date, selection, onSelectionChange }) {
  if (!activity) return null;

  const pricingKeys = Object.keys(activity.pricing || {});
  const weekend = date ? isWeekendPricingDay(date) : false;
  const activeLabel = weekend ? "Fri-Sun pricing" : "Mon-Thu pricing";

  return (
    <div className="panel">
      <div className="panel-header">
        <h4>Choose Package</h4>
        {date && (
          <span className={`day-badge ${weekend ? "weekend" : "weekday"}`}>{activeLabel}</span>
        )}
      </div>
      {date && (
        <p className="pricing-note">
          Prices below are being calculated for <strong>{formatBookingDate(date)}</strong> using{" "}
          <strong>{activeLabel}</strong>.
        </p>
      )}
      <div className="price-list">
        {pricingKeys.map((key) => {
          const item = activity.pricing[key];
          const selected = selection === key;
          return (
            <button
              key={key}
              type="button"
              className={`price-item ${selected ? "selected" : ""}`}
              onClick={() => onSelectionChange(key)}
            >
              <div>
                <p className="price-title">{displayName(activity, key)}</p>
                <p className="price-subtitle">Mon-Thu: Rs. {item.weekday}</p>
                <p className="price-subtitle">Fri-Sun: Rs. {item.weekend}</p>
              </div>
              <p className="active-price">Rs. {weekend ? item.weekend : item.weekday}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
