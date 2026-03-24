export const todayDate = () => {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

export const addDays = (date, days) => {
  const next = new Date(`${date}T00:00:00`);
  next.setDate(next.getDate() + days);
  const yyyy = next.getFullYear();
  const mm = String(next.getMonth() + 1).padStart(2, "0");
  const dd = String(next.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

export const formatBookingDate = (date) => {
  if (!date) return "-";
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });
};

export const isWeekendPricingDay = (date) => {
  const day = new Date(`${date}T00:00:00`).getDay();
  return day === 5 || day === 6 || day === 0;
};

export const toMinutes = (time) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

export const toTime = (mins) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

export const generateAllSlots = (slotConfig) => {
  if (!slotConfig) return [];
  const start = toMinutes(slotConfig.openTime);
  const end = toMinutes(slotConfig.closeTime);
  const duration = Number(slotConfig.duration);
  const buffer = Number(slotConfig.buffer);
  const interval = duration + buffer;
  if (interval <= 0) return [];

  const slots = [];
  for (let t = start; t + duration <= end; t += interval) {
    slots.push(toTime(t));
  }
  return slots;
};

export const isPastSlot = (date, time) => {
  const slot = new Date(`${date}T${time}:00`);
  return slot < new Date();
};
