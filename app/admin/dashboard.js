import Link from "next/link";
import LogoutButton from "./logout-button";
import SubmitButton from "./buttons";

const day = (value) => value ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(value)) : "No date";
const FILTERS = ["active", "pending", "confirmed", "completed", "cancelled", "rejected", "all"];
const label = (s) => s[0].toUpperCase() + s.slice(1);

function whatsapp(phone) {
  const digits = String(phone).replace(/\D/g, "");
  return "https://wa.me/" + (digits.length === 10 ? "91" + digits : digits);
}

function StatusForm({ action, id, status, children, primary, confirmText }) {
  return (
    <form action={action}>
      <input type="hidden" name="booking_id" value={id} />
      <input type="hidden" name="status" value={status} />
      <SubmitButton className={primary ? "ad-btn ad-primary" : "ad-btn"} confirmText={confirmText}>{children}</SubmitButton>
    </form>
  );
}

export default function Dashboard({ admin, vehicles, active, history, filter, today, error, actions, models, ratesReady }) {
  const available = vehicles.filter((v) => v.status === "available");
  const pending = active.filter((b) => b.status === "pending");
  const confirmed = active.filter((b) => b.status === "confirmed");
  const pickups = confirmed.filter((b) => b.start_date === today);
  const returns = confirmed.filter((b) => b.end_date === today);
  const overdue = confirmed.filter((b) => b.end_date < today);
  const rows = filter === "active" ? active : filter === "all" ? history : history.filter((b) => b.status === filter);
  const stats = [["Pending", pending.length], ["Pickups today", pickups.length], ["Returns today", returns.length], ["Overdue", overdue.length], ["Vehicles available", available.length + " of " + vehicles.length]];

  return (
    <div className="ad">
      <header className="ad-bar">
        <Link className="ad-brand" href="/">chalo riders</Link>
        <nav aria-label="Dashboard"><a href="#bookings">Bookings</a><a href="#new">New booking</a><a href="#fleet">Fleet</a><a href="#prices">Prices</a></nav>
        <div className="ad-user"><span>{admin.display_name || admin.role}</span><LogoutButton /></div>
      </header>

      <main className="ad-main">
        <h1>Dashboard <span>{day(today)}</span></h1>
        {error && <p className="form-error" role="alert">Could not load data: {error}</p>}
        <dl className="ad-stats">
          {stats.map(([name, value]) => (
            <div key={name} className={name === "Overdue" && value > 0 ? "warn" : undefined}><dt>{name}</dt><dd>{value}</dd></div>
          ))}
        </dl>

        <div className="ad-columns">
          <section className="ad-panel" id="bookings">
            <h2>Bookings</h2>
            <nav className="ad-filters" aria-label="Filter bookings">
              {FILTERS.map((f) => <Link key={f} href={"/admin?show=" + f} scroll={false} aria-current={f === filter ? "page" : undefined}>{label(f)}</Link>)}
            </nav>
            {rows.length === 0 && <p className="ad-empty">No {filter === "all" ? "" : filter + " "}bookings.</p>}
            <ul>
              {rows.map((b) => (
                <li key={b.id} className="ad-booking">
                  <div>
                    <strong>{b.customer_name}</strong> <span className={"ad-status " + b.status}>{b.status}</span>
                    {b.status === "confirmed" && b.end_date < today && <span className="ad-status overdue">overdue</span>}
                    <p>{b.vehicle_name}{b.vehicle_id ? " · unit " + b.vehicle_id.slice(-2) : ""}</p>
                    <p>{day(b.start_date)} to {day(b.end_date)}</p>
                    <p className="ad-contact"><a href={"tel:" + b.customer_phone}>{b.customer_phone}</a><a href={whatsapp(b.customer_phone)} target="_blank" rel="noreferrer">WhatsApp</a></p>
                  </div>
                  <div className="ad-actions">
                    {b.status === "pending" && <>
                      <StatusForm action={actions.updateBookingStatus} id={b.id} status="confirmed" primary>Confirm</StatusForm>
                      <StatusForm action={actions.updateBookingStatus} id={b.id} status="rejected" confirmText={"Reject the booking for " + b.customer_name + "?"}>Reject</StatusForm>
                    </>}
                    {b.status === "confirmed" && <>
                      <StatusForm action={actions.updateBookingStatus} id={b.id} status="completed" primary confirmText={"Mark " + b.customer_name + "'s rental as returned?"}>Mark returned</StatusForm>
                      <StatusForm action={actions.updateBookingStatus} id={b.id} status="cancelled" confirmText={"Cancel the booking for " + b.customer_name + "?"}>Cancel</StatusForm>
                    </>}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <div>
            <section className="ad-panel" id="new">
              <h2>New booking</h2>
              <form action={actions.createBooking} className="ad-form">
                <label>Customer name<input name="customer_name" required maxLength={100} autoComplete="off" /></label>
                <label>Phone number<input name="customer_phone" type="tel" required maxLength={20} autoComplete="off" /></label>
                <label className="wide">Vehicle
                  <select name="vehicle_id" required defaultValue="">
                    <option value="" disabled>Select a vehicle</option>
                    {available.map((v) => <option key={v.id} value={v.id}>{v.name} · unit {v.id.slice(-2)}</option>)}
                  </select>
                </label>
                <label>Pickup date<input name="start_date" type="date" required /></label>
                <label>Return date<input name="end_date" type="date" required /></label>
                <SubmitButton className="ad-btn ad-primary wide" disabled={!available.length}>Add booking</SubmitButton>
              </form>
            </section>

            <section className="ad-panel" id="prices">
              <h2>Prices per hour (₹)</h2>
              {!ratesReady && <p className="form-error">To edit prices, first run supabase/migrations/202612240002_rates_and_availability.sql in Supabase.</p>}
              <p>Leave both boxes empty to show &quot;Price on request&quot;.</p>
              {models.map((m) => (
                <form key={m.name + (m.rates ? m.rates.weekday + "-" + m.rates.weekend : "")} action={actions.updateRates} className="ad-price">
                  <input type="hidden" name="model" value={m.name} />
                  <strong>{m.name}</strong>
                  <label>Weekday<input name="weekday_rate" type="number" min="1" max="100000" step="1" inputMode="numeric" defaultValue={m.rates?.weekday ?? ""} /></label>
                  <label>Weekend<input name="weekend_rate" type="number" min="1" max="100000" step="1" inputMode="numeric" defaultValue={m.rates?.weekend ?? ""} /></label>
                  <SubmitButton disabled={!ratesReady}>Save</SubmitButton>
                </form>
              ))}
            </section>

            <section className="ad-panel" id="fleet">
              <h2>Fleet</h2>
              {vehicles.length === 0 && <p className="ad-empty">No vehicles found. Apply the database migration.</p>}
              <ul>
                {vehicles.map((v) => (
                  <li key={v.id} className="ad-vehicle">
                    <div><strong>{v.name}</strong> <span>unit {v.id.slice(-2)}</span></div>
                    <form action={actions.updateVehicleStatus} className="ad-segment" aria-label={v.name + " unit " + v.id.slice(-2) + " status"}>
                      <input type="hidden" name="vehicle_id" value={v.id} />
                      {[["available", "Available"], ["maintenance", "Service"], ["unavailable", "Off"]].map(([value, text]) => (
                        <button key={value} name="status" value={value} className={v.status === value ? "on " + value : undefined} aria-pressed={v.status === value}>{text}</button>
                      ))}
                    </form>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
