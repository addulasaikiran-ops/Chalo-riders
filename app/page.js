import { fleet, groupFleet, getRates, whatsappUrl, businessLocation, businessPhone } from "@/lib/config";
import { createClient } from "@/lib/supabase/server";
import Estimator from "./components/estimator";

export const dynamic = "force-dynamic";

const ask = (text) => whatsappUrl("Hi Chalo Riders! " + text);

export default async function HomePage() {
  let available = fleet;
  const supabase = await createClient();
  if (supabase) {
    const { data } = await supabase.from("vehicles").select("id").eq("status", "available");
    if (data) available = fleet.filter((v) => data.some((row) => row.id === v.id));
  }
  const models = groupFleet(available);
  const priced = groupFleet(fleet).filter(getRates);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header wrap">
        <a className="brand" href="#">chalo riders</a>
        <nav aria-label="Main"><a href="#fleet">Vehicles</a><a href="#rates">Rates</a><a href="#booking">Booking</a></nav>
        <a className="btn btn-dark" href={ask("I want to rent a vehicle.")} target="_blank" rel="noreferrer">WhatsApp us</a>
      </header>

      <main id="main">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <h1>Rent a scooter, bike or Thar</h1>
              <p>Pick your times, see the price, and book with us on WhatsApp. Scooters start at ₹80 an hour.</p>
            </div>
            {models.length ? <Estimator models={models} /> : (
              <div className="estimator"><h2>All vehicles are out</h2><a className="btn btn-lime" href={ask("When is a vehicle next available?")} target="_blank" rel="noreferrer">Ask when one is free</a></div>
            )}
          </div>
        </section>

        <section className="section wrap" id="fleet">
          <h2>Our vehicles</h2>
          {!models.length && <p>Nothing is marked available right now.</p>}
          {models.map((v) => {
            const rates = getRates(v);
            return (
              <article className="vehicle" key={v.name}>
                <div className="vehicle-picture"><img src={v.image} alt={v.imageAlt} loading="lazy" decoding="async" referrerPolicy="no-referrer" /></div>
                <div>
                  <h3>{v.name}</h3>
                  <p>{v.description}</p>
                  <p className="vehicle-facts">{v.seats} seats{v.transmission ? ", " + v.transmission.toLowerCase() : ""}{v.units > 1 ? ", " + v.units + " available" : ""}</p>
                  <p className="vehicle-price">{rates ? "₹" + rates.weekday + " an hour" : "Price on request"}</p>
                  <a className="btn btn-dark" href={ask("Is the " + v.name + " available? Please share price and terms.")} target="_blank" rel="noreferrer">Ask about the {v.name}</a>
                </div>
              </article>
            );
          })}
        </section>

        <section className="section wrap split" id="rates">
          <div>
            <h2>Hourly rates</h2>
            <p>Weekend rates apply on Saturday and Sunday, India time. Part hours count as a full hour. We confirm the final price on WhatsApp.</p>
          </div>
          <table>
            <thead><tr><th scope="col">Vehicle</th><th scope="col">Weekdays</th><th scope="col">Weekends</th></tr></thead>
            <tbody>
              {priced.map((v) => <tr key={v.name}><th scope="row">{v.name}</th><td>₹{getRates(v).weekday}</td><td>₹{getRates(v).weekend}</td></tr>)}
              <tr><th scope="row">Mahindra Thar</th><td colSpan={2}>On request</td></tr>
            </tbody>
          </table>
        </section>

        <section className="band" id="booking">
          <div className="wrap">
            <h2>How booking works</h2>
            <ol>
              <li><h3>Send your times</h3><p>Use the price box above, or message us with the vehicle and dates you want.</p></li>
              <li><h3>Get confirmation</h3><p>We reply with availability, the total price, the documents to bring and the pickup point.</p></li>
              <li><h3>Collect and ride</h3><p>Check the rental terms, show your documents and take the keys.</p></li>
            </ol>
          </div>
        </section>

        <section className="section wrap split" id="questions">
          <h2>Common questions</h2>
          <div>
            <details><summary>Is my booking confirmed when I send the message?</summary><p>No. It is confirmed only after we reply on WhatsApp.</p></details>
            <details><summary>Which documents do I need?</summary><p>We tell you on WhatsApp before pickup. To drive any of these vehicles you need a valid driving licence for that type.</p></details>
            <details><summary>Where do I collect the vehicle?</summary><p>{process.env.NEXT_PUBLIC_BUSINESS_LOCATION ? businessLocation : "We share the pickup point when we confirm your booking."}</p></details>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <p className="footer-name">chalo riders</p>
          <p>
            <a href={ask("I have a question.")} target="_blank" rel="noreferrer">WhatsApp</a>
            {businessPhone && <a href={"tel:" + businessPhone}>{businessPhone}</a>}
            <a href="/admin/login">Admin</a>
            <span>© {new Date().getFullYear()} Chalo Riders</span>
          </p>
        </div>
      </footer>
    </>
  );
}
