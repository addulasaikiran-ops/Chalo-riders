"use client";
import { useEffect, useState } from "react";
import { estimateRental, getRates, whatsappUrl } from "@/lib/config";

// Date as an India-time "YYYY-MM-DDTHH:mm" string.
const indiaTime = (ms) => new Date(ms + 5.5 * 36e5).toISOString().slice(0, 16);
const readable = (value) => new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(value + ":00+05:30"));

export default function Estimator({ models }) {
  const [name, setName] = useState(models[0].name);
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [now, setNow] = useState("");

  useEffect(() => {
    const current = indiaTime(Date.now());
    const tomorrow = indiaTime(Date.now() + 864e5).slice(0, 10);
    setNow(current);
    setPickup(tomorrow + "T10:00");
    setDropoff(tomorrow + "T14:00");
  }, []);

  const vehicle = models.find((m) => m.name === name) || models[0];
  const result = pickup && dropoff ? estimateRental(vehicle, pickup, dropoff) : null;
  const past = now && pickup && pickup < now;
  const error = past ? "Pickup time is in the past." : result?.error;
  const rates = getRates(vehicle);

  let message = "Hi Chalo Riders! I want to rent the " + vehicle.name + ".";
  if (result && !error) {
    message += "\nPickup: " + readable(pickup) + "\nReturn: " + readable(dropoff) + "\nDuration: " + result.hours + " hours";
    if (result.total !== null) message += "\nWebsite estimate: ₹" + result.total;
  }
  message += "\nPlease confirm availability and terms.";

  return (
    <div className="estimator">
      <h2>Price your ride</h2>
      <label htmlFor="vehicle">Vehicle</label>
      <select id="vehicle" value={name} onChange={(e) => setName(e.target.value)}>
        {models.map((m) => <option key={m.name}>{m.name}</option>)}
      </select>
      <div className="estimator-times">
        <div>
          <label htmlFor="pickup">Pickup (India time)</label>
          <input id="pickup" type="datetime-local" min={now} value={pickup} onChange={(e) => setPickup(e.target.value)} />
        </div>
        <div>
          <label htmlFor="dropoff">Return (India time)</label>
          <input id="dropoff" type="datetime-local" min={pickup || now} value={dropoff} onChange={(e) => setDropoff(e.target.value)} />
        </div>
      </div>
      <output className="estimate" aria-live="polite">
        {error ? <span className="estimate-error">{error}</span>
          : result && result.total !== null ? <><strong>₹{result.total.toLocaleString("en-IN")}</strong><span>estimate for {result.hours} {result.hours === 1 ? "hour" : "hours"}</span></>
          : !rates ? <><strong>On request</strong><span>we&apos;ll send the price on WhatsApp</span></>
          : <><strong>₹{rates.weekday}</strong><span>per hour on weekdays</span></>}
      </output>
      <a className="btn btn-lime" href={whatsappUrl(message)} target="_blank" rel="noreferrer" aria-disabled={!!error}
        onClick={(e) => error && e.preventDefault()}>Send on WhatsApp</a>
    </div>
  );
}
