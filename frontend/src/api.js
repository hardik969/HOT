const API_BASE = (import.meta.env.VITE_API_BASE || "/api").replace(/\/$/, "");

const parseResponse = async (res) => {
  const text = await res.text();
  let data = {};

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }
  }

  if (!res.ok) {
    const error = new Error(data.message || data.error || "Request failed");
    error.status = res.status;
    error.data = data;
    throw error;
  }
  return data;
};

const withNetworkMessage = async (request, fallbackMessage) => {
  try {
    return await request();
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(fallbackMessage);
    }
    throw error;
  }
};

export const fetchActivities = async () => {
  return withNetworkMessage(async () => {
    const res = await fetch(`${API_BASE}/activities`);
    return parseResponse(res);
  }, "We couldn't reach the booking server. Start the backend and try again.");
};

export const fetchSlots = async ({ activityId, date }) => {
  return withNetworkMessage(async () => {
    const params = new URLSearchParams({ activityId: String(activityId), date });
    const res = await fetch(`${API_BASE}/bookings/slots?${params.toString()}`);
    return parseResponse(res);
  }, "We couldn't load time slots from the booking server.");
};

export const createBooking = async (payload) => {
  return withNetworkMessage(async () => {
    const res = await fetch(`${API_BASE}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return parseResponse(res);
  }, "We couldn't submit the booking because the booking server is unavailable.");
};
