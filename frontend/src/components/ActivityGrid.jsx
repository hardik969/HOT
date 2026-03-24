export default function ActivityGrid({ activities, selectedActivityId, onSelect }) {
  return (
    <section className="activity-grid">
      {activities.map((activity) => (
        <button
          key={activity.id}
          type="button"
          className={`activity-card ${selectedActivityId === activity.id ? "selected" : ""}`}
          onClick={() => onSelect(activity)}
        >
          <p className="activity-type">{activity.type}</p>
          <h3>{activity.name}</h3>
          <p className="activity-meta">
            {activity.slotConfig.duration} mins + {activity.slotConfig.buffer} mins buffer
          </p>
        </button>
      ))}
    </section>
  );
}
