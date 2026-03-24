export default function BookingForm({ form, onChange }) {
  return (
    <div className="panel">
      <h4>Contact Details</h4>
      <div className="field-group">
        <label className="label" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          className="input"
          type="text"
          placeholder="Enter full name"
          value={form.name}
          onChange={(e) => onChange({ ...form, name: e.target.value })}
        />
      </div>
      <div className="field-group">
        <label className="label" htmlFor="phone">
          Phone
        </label>
        <input
          id="phone"
          className="input"
          type="tel"
          placeholder="Enter phone number"
          value={form.phone}
          onChange={(e) => onChange({ ...form, phone: e.target.value })}
        />
      </div>
    </div>
  );
}
