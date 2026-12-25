import { fleet, getRates, withRates, whatsappUrl, businessLocation, businessPhone } from "@/lib/config";
import { createClient } from "@/lib/supabase/server";
import Header from "./components/header";
import Booking from "./components/booking";

export const dynamic = "force-dynamic";

const ask = (text) => whatsappUrl("Hi Chalo Riders! " + text);

async function loadShop() {
  const supabase = await createClient();
  let on = null, busy = null, rates = [];
  if (supabase) {
    const [v, b, r] = await Promise.all([
      supabase.from("vehicles").select("id").eq("status", "available"),
      supabase.rpc("busy_dates"),
      supabase.from("model_rates").select("model,weekday_rate,weekend_rate"),
    ]);
    on = v.data; busy = b.data; rates = r.data || [];
  }
  const units = withRates(fleet, rates).map((u) => ({ ...u, enabled: on ? on.some((row) => row.id === u.id) : true }));
  const models = [...new Set(units.map((u) => u.name))].map((name) => {
    const own = units.filter((u) => u.name === name);
    return { ...own[0], units: own };
  });
  return { models, busy: busy || [], live: Boolean(on && busy) };
}

export default async function HomePage() {
  const shop = await loadShop();

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />

      <main id="main">
        <Booking {...shop} />

        <section className="section wrap split" id="rates">
          <div>
            <h2>Hourly rates</h2>
            <p>Weekend rates apply on Saturday and Sunday, India time. Part hours count as a full hour. We confirm the final price on WhatsApp.</p>
          </div>
          <table>
            <thead><tr><th scope="col">Vehicle</th><th scope="col">Weekdays</th><th scope="col">Weekends</th></tr></thead>
            <tbody>
              {shop.models.map((v) => <tr key={v.name}><th scope="row">{v.name}</th>{getRates(v) ? <><td>₹{getRates(v).weekday}</td><td>₹{getRates(v).weekend}</td></> : <td colSpan={2}>On request</td>}</tr>)}
            </tbody>
          </table>
        </section>

        <section className="band" id="booking">
          <div className="wrap">
            <h2>How booking works</h2>
            <ol>
              <li><h3>Send your times</h3><p>Use the booking box at the top, or message us with the vehicle and dates you want.</p></li>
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
            <a href={"tel:" + businessPhone}>{businessPhone}</a>
            <a href="/admin/login">Admin</a>
            <span>© {new Date().getFullYear()} Chalo Riders</span>
          </p>
        </div>
      </footer>
    </>
  );
}
