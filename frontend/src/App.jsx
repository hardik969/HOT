import { useEffect, useState } from "react";
import { fetchActivities } from "./api";
import ActivityGrid from "./components/ActivityGrid";
import BookingPage from "./components/BookingPage";

export default function App() {
  const [activities, setActivities] = useState([]);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchActivities();
        setActivities(data);
      } catch (err) {
        setError(err.message || "Unable to load activities");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <main className="app-shell">
      <header className="hero">
        <h1>House of Thrill</h1>
        <p>Book your favorite activity in seconds.</p>
      </header>

      {loading && <p className="status">Loading activities...</p>}
      {error && (
        <section className="status error">
          <h2 className="status-title">Booking service unavailable</h2>
          <p>{error}</p>
        </section>
      )}

      {!loading && !selectedActivity && !error && (
        <>
          <h2 className="section-title">Choose an Activity</h2>
          <ActivityGrid
            activities={activities}
            selectedActivityId={selectedActivity?.id}
            onSelect={setSelectedActivity}
          />
          {!activities.length && (
            <section className="status empty-state">
              <h3 className="status-title">No activities available yet</h3>
              <p>The backend is running, but it has not returned any bookable activities.</p>
            </section>
          )}
        </>
      )}

      {!loading && selectedActivity && (
        <BookingPage activity={selectedActivity} onBack={() => setSelectedActivity(null)} />
      )}
    </main>
  );
}
