import { useEffect, useMemo, useState } from "react";
import { createBooking, fetchSlots } from "../api";
import DateSelector from "./DateSelector";
import PricingDisplay from "./PricingDisplay";
import SlotSelector from "./SlotSelector";
import BookingForm from "./BookingForm";
import BookingSummary from "./BookingSummary";
import { todayDate } from "../utils";

export default function BookingPage({ activity, onBack }) {
  const [date, setDate] = useState(todayDate());
  const [selection, setSelection] = useState("");
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [contact, setContact] = useState({ name: "", phone: "" });
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const isEscape = activity?.name === "Escape Rooms";
  const canBook =
    !!selection && !!selectedSlot && !!contact.name.trim() && !!contact.phone.trim() && !bookingLoading;

  useEffect(() => {
    if (!activity?.id || !date) return;
    let active = true;

    const loadSlots = async () => {
      setSlotsLoading(true);
      setError("");
      setSelectedSlot("");
      try {
        const slots = await fetchSlots({ activityId: activity.id, date });
        if (!active) return;
        setAvailableSlots(slots);
      } catch (err) {
        if (!active) return;
        setError(err.message || "Unable to fetch slots");
        setAvailableSlots([]);
      } finally {
        if (active) setSlotsLoading(false);
      }
    };

    loadSlots();
    return () => {
      active = false;
    };
  }, [activity?.id, date]);

  useEffect(() => {
    const firstKey = Object.keys(activity?.pricing || {})[0] || "";
    setSelection(firstKey);
  }, [activity?.id]);

  const payload = useMemo(() => {
    const base = {
      activityId: activity?.id,
      date,
      timeSlot: selectedSlot,
      userDetails: {
        name: contact.name.trim(),
        phone: contact.phone.trim()
      }
    };
    if (isEscape) return { ...base, groupSize: selection };
    return { ...base, packageType: selection };
  }, [activity?.id, date, selectedSlot, contact.name, contact.phone, selection, isEscape]);

  const handleBook = async () => {
    if (!canBook) return;
    setBookingLoading(true);
    setError("");
    setSuccess("");
    try {
      await createBooking(payload);
      setSuccess("Booking confirmed!");
      const refreshed = await fetchSlots({ activityId: activity.id, date });
      setAvailableSlots(refreshed);
      setSelectedSlot("");
    } catch (err) {
      if (err.status === 409 || /already booked|unavailable/i.test(err.message)) {
        setError("Slot just got booked, please select another");
        const refreshed = await fetchSlots({ activityId: activity.id, date });
        setAvailableSlots(refreshed);
        setSelectedSlot("");
      } else {
        setError(err.message || "Booking failed. Try again.");
      }
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <section className="booking-layout">
      <div className="left-stack">
        <div className="title-row">
          <button type="button" className="back-btn" onClick={onBack}>
            Back
          </button>
          <h2>{activity.name}</h2>
        </div>

        <PricingDisplay
          activity={activity}
          date={date}
          selection={selection}
          onSelectionChange={setSelection}
        />
        <DateSelector value={date} onChange={setDate} />
        <SlotSelector
          activity={activity}
          date={date}
          availableSlots={availableSlots}
          selectedSlot={selectedSlot}
          onSelect={setSelectedSlot}
          loading={slotsLoading}
        />
        <BookingForm form={contact} onChange={setContact} />
        {(error || success) && (
          <p className={`toast ${error ? "error" : "success"}`}>{error || success}</p>
        )}
      </div>

      <div className="right-stack">
        <BookingSummary
          activity={activity}
          date={date}
          slot={selectedSlot}
          selection={selection}
          contact={contact}
        />
      </div>

      <div className="fixed-cta-wrap">
        <button type="button" className="book-btn" disabled={!canBook} onClick={handleBook}>
          {bookingLoading ? "Booking..." : "Book Now"}
        </button>
      </div>
    </section>
  );
}
