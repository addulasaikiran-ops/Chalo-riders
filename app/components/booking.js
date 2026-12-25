"use client";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { businessPhone, estimateRental, freeUnits, getRates, whatsappUrl } from "@/lib/config";

// Date as an India-time "YYYY-MM-DDTHH:mm" string.
const indiaTime = (ms) => new Date(ms + 5.5 * 36e5).toISOString().slice(0, 16);
const readable = (value) => new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(value + ":00+05:30"));
const rupees = (n) => "₹" + n.toLocaleString("en-IN");

// models: [{ name, units: [...] , ...details }]. live is false when availability cannot be read.
export default function Booking({ models, busy, live }) {
  const [name, setName] = useState(models[0].name);
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [now, setNow] = useState("");
  const [away, setAway] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setAway(!entry.isIntersecting));
    watcher.observe(document.getElementById("book"));
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    const tomorrow = indiaTime(Date.now() + 864e5).slice(0, 10);
    setNow(indiaTime(Date.now()));
    setPickup(tomorrow + "T10:00");
    setDropoff(tomorrow + "T14:00");
  }, []);

  const check = (model) => {
    const result = pickup && dropoff ? estimateRental(model, pickup, dropoff) : null;
    const error = now && pickup && pickup < now ? "Pickup time is in the past." : result?.error;
    const free = live && result && !error ? freeUnits(model.units, busy, pickup.slice(0, 10), dropoff.slice(0, 10)).length : null;
    return { result, error, free };
  };

  const vehicle = models.find((m) => m.name === name) || models[0];
  const { result, error, free } = check(vehicle);
  const booked = free === 0;
  const rates = getRates(vehicle);

  let message = "Hi Chalo Riders! I want to book the " + vehicle.name + ".";
  if (result && !error) {
    message += "\nPickup: " + readable(pickup) + "\nReturn: " + readable(dropoff) + "\nDuration: " + result.hours + " hours";
    if (result.total !== null) message += "\nWebsite estimate: " + rupees(result.total);
  }
  message += booked ? "\nThe website shows it as booked. Is there another date or vehicle?" : "\nPlease confirm availability and terms.";

  function bookNow(model) {
    setName(model);
    document.getElementById("book").scrollIntoView();
    document.querySelector('input[name="vehicle"]:checked')?.focus({ preventScroll: true });
  }

  const from = Math.min(...models.filter(getRates).map((m) => getRates(m).weekday));

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Rent a scooter, bike or car</h1>
            <p>Pick your dates, see the price, and book on WhatsApp.{Number.isFinite(from) ? " From " + rupees(from) + " an hour." : ""}</p>
          </div>
          <div className="estimator" id="book">
            <h2>Book your ride</h2>
            <fieldset className="picker">
              <legend>Vehicle</legend>
              {models.map((m) => (
                <label key={m.name}>
                  <input type="radio" name="vehicle" value={m.name} checked={m.name === name} onChange={() => setName(m.name)} />
                  <span>{m.name}</span>
                </label>
              ))}
            </fieldset>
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
            <div className="durations" role="group" aria-label="Quick rental length">
              {[[4, "4 hours"], [8, "8 hours"], [24, "1 day"], [48, "2 days"]].map(([h, text]) => (
                <button type="button" key={h} aria-pressed={result?.hours === h} disabled={!pickup}
                  onClick={() => setDropoff(indiaTime(Date.parse(pickup + ":00+05:30") + h * 36e5))}>{text}</button>
              ))}
            </div>
            <output className="estimate" aria-live="polite">
              {error ? <span className="estimate-error">{error}</span>
                : result && result.total !== null ? <><strong>{rupees(result.total)}</strong><span>estimate for {result.hours} {result.hours === 1 ? "hour" : "hours"}</span></>
                : !rates ? <><strong>On request</strong><span>we&apos;ll send the price on WhatsApp</span></>
                : <><strong>{rupees(rates.weekday)}</strong><span>per hour on weekdays</span></>}
              {booked && <span className="estimate-error">Booked for these dates.</span>}
            </output>
            <a className="btn btn-lime" href={whatsappUrl(message)} target="_blank" rel="noreferrer" aria-disabled={!!error}
              onClick={(e) => error && e.preventDefault()}>{booked ? "Ask for other dates" : "Book on WhatsApp"}</a>
          </div>
        </div>
      </section>

      <section className="section wrap" id="fleet">
        <h2>Our vehicles</h2>
        {models.map((v) => {
          const r = getRates(v);
          const c = check(v);
          return (
            <article className="vehicle" key={v.name}>
              <div className={"vehicle-picture" + (v.photo ? " photo" : "") + (v.wide ? " wide" : "")}><img src={v.image} alt={v.imageAlt} loading="lazy" decoding="async" referrerPolicy="no-referrer" /></div>
              <div>
                <h3>{v.name}</h3>
                <p className={"availability" + (c.free === 0 ? " booked" : c.free ? " free" : "")}>
                  {c.free === null ? "Ask us for availability" : c.free === 0 ? "Booked" : "Available" + (v.units.length > 1 ? " (" + c.free + " of " + v.units.length + ")" : "")}
                </p>
                <p>{v.description}</p>
                <p>{v.seats} seats{v.transmission ? ", " + v.transmission.toLowerCase() : ""}</p>
                <p className="vehicle-price">{r ? rupees(r.weekday) + " an hour" : "Price on request"}</p>
                {r && c.result && !c.error && <p>{rupees(c.result.total)} for your {c.result.hours} {c.result.hours === 1 ? "hour" : "hours"}</p>}
                <button className="btn btn-dark" onClick={() => bookNow(v.name)}>Book now<span className="sr-only">: {v.name}</span></button>
              </div>
            </article>
          );
        })}
      </section>

      {away && (
        <div className="dock">
          <div>
            <strong>{vehicle.name}</strong>
            <span>{!error && result && result.total !== null ? rupees(result.total) + " for " + result.hours + " h" : "Price on request"}</span>
          </div>
          <a className="btn btn-line" href={"tel:" + businessPhone} aria-label="Call us"><Phone size={20} aria-hidden="true" /></a>
          <button className="btn btn-lime" onClick={() => bookNow(vehicle.name)}>Book</button>
        </div>
      )}
    </>
  );
}
