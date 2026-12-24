import {ArrowRight,CheckCircle2,Clock3,MapPin,ShieldCheck,Sparkles} from "lucide-react";
import {fleet,whatsappUrl,businessLocation,getHourlyRate} from "@/lib/config";
import {createClient as createSupabaseServer} from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

function VehicleCard({vehicle,index}) {
  const message="Hi Chalo Riders! I want to enquire about renting "+vehicle.name+" (unit "+(index+1)+"). Please share availability, rental price and terms.";
  return <article className="vehicle-card">
    <div className={"vehicle-visual "+vehicle.accent}>
      <span className="vehicle-tag">{vehicle.type}</span>
      <img className="vehicle-photo" src={vehicle.image} alt={vehicle.imageAlt||vehicle.name} loading="lazy" decoding="async"/>
    </div>
    <div className="vehicle-info">
      <h3>{vehicle.name}</h3>
      <p>{vehicle.description}</p>
      <div className="vehicle-meta"><span>♙ {vehicle.seats} seats</span><span>◷ {vehicle.transmission}</span></div>
      <div className="vehicle-footer"><small>{getHourlyRate(vehicle) !== null ? "₹" + getHourlyRate(vehicle) + " / hour" : "Enquire for pricing"}</small><a href={whatsappUrl(message)} target="_blank" rel="noreferrer">Enquire on WhatsApp ↗</a></div>
    </div>
  </article>;
}

export default async function HomePage() {
  let visibleFleet=fleet;
  const supabase=await createSupabaseServer();
  if(supabase) {
    const {data}=await supabase.from("vehicles").select("id").eq("status","available");
    if(data) visibleFleet=fleet.filter(v=>data.some(row=>row.id===v.id));
  }
  return <main><div className="container">
    <header className="site-header">
      <a className="brand" href="#"><span className="brand-mark">↗</span><span>chalo<span style={{color:"#789044"}}>riders.</span></span></a>
      <nav className="nav-links"><a href="#fleet">Our fleet</a><a href="#how-it-works">How it works</a><a href="#contact">Contact</a></nav>
      <a className="btn btn-dark header-cta" href={whatsappUrl("Hi Chalo Riders! I would like to enquire about vehicle rentals.")} target="_blank" rel="noreferrer">Book a ride <ArrowRight size={15}/></a>
    </header>
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow"><Sparkles size={14}/> Your local ride partner</span>
        <h1>Your ride.<br/>Your route.<br/><span style={{color:"#d7f36a"}}>Chalo!</span></h1>
        <p>From quick city runs to weekend adventures, pick a ride that fits your plan. Simple enquiries, friendly support, and booking over WhatsApp.</p>
        <div className="hero-actions"><a className="btn btn-lime" href="#fleet">Explore vehicles <ArrowRight size={16}/></a><a className="btn btn-ghost" href={whatsappUrl("Hi Chalo Riders! Please help me choose a rental vehicle.")} target="_blank" rel="noreferrer">Chat with us</a></div>
      </div>
      <div className="hero-art"><div className="hero-orbit"><span className="hero-vehicle">🛵</span></div><div className="hero-sticker">READY WHEN YOU ARE ✦</div></div>
    </section>
    <div className="trust-row"><span><CheckCircle2 size={15}/> Easy WhatsApp booking</span><span><ShieldCheck size={15}/> Clear rental terms</span><span><Clock3 size={15}/> Quick response</span><span><MapPin size={15}/> {businessLocation}</span></div>
    <section className="section" id="fleet">
      <div className="section-head"><div><span className="kicker">Find your perfect ride</span><h2>Pick your wheels.</h2></div><p className="section-sub">A small, carefully maintained fleet for everyday rides and special plans. Hourly rates update automatically based on the current date. Contact us for availability and rental terms.</p></div>
      {visibleFleet.length?<div className="vehicle-grid">{visibleFleet.map((v,i)=><VehicleCard key={v.id} vehicle={v} index={i}/>)}</div>:<p className="section-sub">No vehicles are currently marked available. Message us to ask about upcoming availability.</p>}
    </section>
    <section className="section" id="how-it-works">
      <div className="section-head"><div><span className="kicker">No complicated checkout</span><h2>Three steps. Then go.</h2></div><p className="section-sub">Talk to our team directly. We confirm the vehicle, price, documents and pickup details before your ride.</p></div>
      <div className="steps"><div className="step"><b>01</b><h3>Choose a vehicle</h3><p>Browse the fleet and select the ride that suits your journey.</p></div><div className="step"><b>02</b><h3>Message us</h3><p>Send your dates and rental duration on WhatsApp. We confirm availability and total cost.</p></div><div className="step"><b>03</b><h3>Verify & ride</h3><p>Review rental terms, bring required documents, collect your ride and enjoy the trip.</p></div></div>
    </section>
    <section className="cta-panel" id="contact"><div><span className="kicker">Let's get you moving</span><h2>Got a destination in mind?</h2><p>Tell us where you're headed. We'll help you find the right ride.</p></div><a className="btn btn-dark" href={whatsappUrl("Hi Chalo Riders! I want to book a rental. Please share availability and prices.")} target="_blank" rel="noreferrer">Start a WhatsApp chat <ArrowRight size={16}/></a></section>
    <footer className="footer"><a className="brand" href="#"><span className="brand-mark">↗</span><span>chalo<span style={{color:"#789044"}}>riders.</span></span></a><span>© {new Date().getFullYear()} Chalo Riders. Ride safe, ride happy.</span><a href="/admin/login">Admin access</a></footer>
  </div></main>;
}
