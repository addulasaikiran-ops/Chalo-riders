"use client";

import {useEffect,useMemo,useState} from "react";
import {ArrowRight,Check,ChevronDown,Clock3,MapPin,Menu,MessageCircle,Phone,ShieldCheck,Sparkles, X} from "lucide-react";
import {callUrl,getHourlyRate,whatsappUrl} from "@/lib/config";

const categories=["All rides","Scooters","Bikes","SUV"];
const durations=[1,2,3,4,6,8,12];
const today=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);};
const prettyDate=value=>value?new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"Asia/Kolkata"}).format(new Date(value+"T12:00:00+05:30")):"";

function Brand(){return <a className="brand" href="#" aria-label="Chalo Riders home"><span className="brand-mark">↗</span><span>chalo<span className="brand-accent">riders.</span></span></a>;}

function VehicleCard({vehicle,onEnquire}){
  const rate=getHourlyRate(vehicle,new Date());
  return <article className="vehicle-card">
    <div className={"vehicle-visual "+vehicle.accent}>
      <span className="vehicle-tag">{vehicle.type}</span>
      <img className="vehicle-photo" src={vehicle.image} alt={vehicle.imageAlt||vehicle.name} loading="lazy" decoding="async"/>
      <span className="unit-label">UNIT · {vehicle.id.slice(-2).toUpperCase()}</span>
    </div>
    <div className="vehicle-info">
      <div className="vehicle-title-row"><h3>{vehicle.name}</h3><span className="vehicle-seat">{vehicle.seats} seats</span></div>
      <p>{vehicle.description}</p>
      <div className="vehicle-meta"><span>{vehicle.transmission}</span><span>•</span><span>{vehicle.category}</span></div>
      <div className="vehicle-footer">
        <div className="rate-wrap">{rate!==null?<><strong>₹{rate}</strong><small>/ hour · today</small></>:<strong className="ask-rate">Ask for price</strong>}</div>
        <button className="btn btn-dark card-enquire" onClick={()=>onEnquire(vehicle)}>Enquire <ArrowRight size={15}/></button>
      </div>
    </div>
  </article>;
}

export default function HomeClient({vehicles,businessLocation}){
  const [category,setCategory]=useState("All rides");
  const [selected,setSelected]=useState(null);
  const [pickupDate,setPickupDate]=useState(today);
  const [pickupTime,setPickupTime]=useState("09:00");
  const [duration,setDuration]=useState("3");
  const [faqOpen,setFaqOpen]=useState(0);
  const [mobileMenu,setMobileMenu]=useState(false);
  const visible=useMemo(()=>vehicles.filter(v=>category==="All rides"||(category==="Scooters"&&v.type==="Scooter")||(category==="Bikes"&&v.type==="Motorcycle")||(category==="SUV"&&v.type==="Jeep")),[vehicles,category]);
  const rate=selected&&pickupDate?getHourlyRate(selected,new Date(pickupDate+"T12:00:00+05:30")):null;
  const estimate=rate===null?null:rate*Number(duration);
  const openEnquiry=vehicle=>{setSelected(vehicle);setPickupDate(today());setPickupTime("09:00");setDuration("3");};
  const closeEnquiry=()=>setSelected(null);
  useEffect(()=>{if(!selected)return;const onKey=e=>{if(e.key==="Escape")closeEnquiry();};window.addEventListener("keydown",onKey);return()=>window.removeEventListener("keydown",onKey);},[selected]);
  const sendEnquiry=()=>{
    if(!selected||!pickupDate||!pickupTime)return;
    const message=["Hi Chalo Riders! I would like to enquire about a rental.","Vehicle: "+selected.name,"Unit ID: "+selected.id,"Pickup date: "+prettyDate(pickupDate),"Pickup time: "+pickupTime,"Duration: "+duration+" hour(s)","Estimated hourly total: "+(estimate===null?"Please confirm the price": "₹"+estimate),"Please confirm availability, final price and rental terms."].join("\n");
    window.open(whatsappUrl(message),"_blank","noopener,noreferrer");
  };
  const faqs=[
    ["How do I book a vehicle?","Choose a vehicle, send your pickup date, time and duration through WhatsApp. Our team will confirm availability and the final details."],
    ["Does the hourly price change by date?","Yes. Scooter and bike estimates automatically use the rate for the pickup date you select. The team confirms the final amount before booking."],
    ["What documents should I bring?","Please ask our team on WhatsApp which identity and driving documents are required for your selected vehicle."],
    ["Is the vehicle guaranteed after I send an enquiry?","No. A WhatsApp enquiry is not a confirmed booking. Your booking is confirmed only after our team checks availability and replies."],
  ];
  return <main className="site-main">
    <div className="container">
      <header className="site-header">
        <Brand/>
        <nav className={"nav-links "+(mobileMenu?"nav-open":"")} aria-label="Main navigation"><a href="#fleet" onClick={()=>setMobileMenu(false)}>Our fleet</a><a href="#how-it-works" onClick={()=>setMobileMenu(false)}>How it works</a><a href="#faq" onClick={()=>setMobileMenu(false)}>FAQs</a><a href="#contact" onClick={()=>setMobileMenu(false)}>Contact</a></nav>
        <a className="btn btn-dark header-cta" href={whatsappUrl("Hi Chalo Riders! I would like to enquire about vehicle rentals.")} target="_blank" rel="noreferrer">Book a ride <ArrowRight size={15}/></a>
        <button className="mobile-menu-button" aria-label="Toggle navigation" aria-expanded={mobileMenu} onClick={()=>setMobileMenu(v=>!v)}>{mobileMenu?<X/>:<Menu/>}</button>
      </header>
      <section className="hero">
        <div className="hero-road-mark" aria-hidden="true">CHALO · CHALO · CHALO ·</div>
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={14}/> YOUR LOCAL RIDE PARTNER</span>
          <h1>Good roads.<br/>Great plans.<br/><span>Let's Chalo.</span></h1>
          <p>Pick a ride for your everyday plans or your next little adventure. Choose your date, check an estimate and talk to our team directly.</p>
          <div className="hero-actions"><a className="btn btn-sun" href="#fleet">Explore the fleet <ArrowRight size={16}/></a><a className="btn btn-ghost" href={whatsappUrl("Hi Chalo Riders! Help me choose a rental vehicle.")} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp us</a><a className="btn btn-ghost call-hero-button" href={callUrl}><Phone size={16}/> Call us</a></div>
          <div className="hero-proof"><span><Check size={14}/> WhatsApp-first booking</span><span><Check size={14}/> Date-based estimates</span></div>
        </div>
        <div className="hero-art" aria-label="Illustration of a scooter ready for a ride"><div className="hero-sun"></div><div className="hero-ride-photo"><span>🛵</span></div><div className="hero-sticker">YOUR NEXT RIDE<br/><b>STARTS HERE ↗</b></div><div className="road-dash"></div></div>
      </section>
      <div className="trust-row"><span><ShieldCheck size={16}/> Direct team support</span><span><Clock3 size={16}/> Hourly rental options</span><span><MapPin size={16}/> {businessLocation}</span></div>
      <section className="section" id="fleet">
        <div className="section-head"><div><span className="kicker">THE FLEET</span><h2>Find your kind of ride.</h2></div><p className="section-sub">Choose a vehicle and tell us when you need it. We’ll confirm availability and the final rental details with you.</p></div>
        <div className="category-row" role="group" aria-label="Filter vehicles">{categories.map(item=><button key={item} className={"category-chip "+(category===item?"active":"")} onClick={()=>setCategory(item)} aria-pressed={category===item}>{item}</button>)}</div>
        {visible.length?<div className="vehicle-grid">{visible.map(vehicle=><VehicleCard key={vehicle.id} vehicle={vehicle} onEnquire={openEnquiry}/>)}</div>:<div className="empty-state"><span>🛵</span><h3>No rides in this category right now.</h3><p>Try another category or message our team to ask about availability.</p><a href={whatsappUrl("Hi Chalo Riders! Please share your available vehicles.")} target="_blank" rel="noreferrer">Ask on WhatsApp <ArrowRight size={14}/></a></div>}
        <p className="rate-note">Displayed scooter and bike rates are estimates based on the selected date. Final price and availability are confirmed by our team.</p>
      </section>
      <section className="ride-ideas"><div><span className="kicker">A RIDE FOR EVERY PLAN</span><h2>Small errands.<br/>Big detours.</h2><p>From getting around town to making a day of the drive, choose a vehicle that fits your plan.</p></div><div className="idea-stack"><div className="idea-card idea-one"><span>01 / CITY DAYS</span><b>Quick runs, easy rides.</b><small>Find your everyday two-wheeler.</small></div><div className="idea-card idea-two"><span>02 / OPEN ROADS</span><b>Take the scenic route.</b><small>Make a little more room for adventure.</small></div></div></section>
      <section className="section how-section" id="how-it-works"><div className="section-head"><div><span className="kicker">HOW IT WORKS</span><h2>Three steps. Then go.</h2></div><p className="section-sub">No complicated checkout. Talk directly with our team and get the details confirmed before you ride.</p></div><div className="steps"><div className="step"><b>01</b><h3>Choose your ride</h3><p>Browse the fleet and pick the vehicle that suits your plan.</p></div><div className="step"><b>02</b><h3>Share your details</h3><p>Choose your pickup date, time and rental duration in the enquiry sheet.</p></div><div className="step"><b>03</b><h3>Confirm & ride</h3><p>Our team confirms availability, final price, documents and pickup details.</p></div></div></section>
      <section className="section faq-section" id="faq"><div className="section-head"><div><span className="kicker">GOOD TO KNOW</span><h2>Quick answers.</h2></div><p className="section-sub">Need something else? Our team can help on WhatsApp.</p></div><div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button aria-expanded={faqOpen===i} onClick={()=>setFaqOpen(faqOpen===i?-1:i)}><span>{q}</span><ChevronDown className={faqOpen===i?"rotated":""} size={18}/></button>{faqOpen===i&&<p>{a}</p>}</div>)}</div></section>
      <section className="cta-panel" id="contact"><div><span className="kicker">READY WHEN YOU ARE</span><h2>Where will the road take you?</h2><p>Tell us what you have in mind. We'll help you find the right ride.</p></div><div className="cta-actions"><a className="btn btn-dark" href={whatsappUrl("Hi Chalo Riders! I want to enquire about a rental. Please share availability and details.")} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp us</a><a className="btn btn-call" href={callUrl}><Phone size={16}/> Call us</a></div></section>
      <footer className="footer"><Brand/><span>© {new Date().getFullYear()} Chalo Riders. Ride safe, ride happy.</span><a href="/admin/login">Admin access</a></footer>
    </div>
    <nav className="mobile-bottom-nav" aria-label="Quick navigation"><a href="#"><span>⌂</span>Home</a><a href="#fleet"><span>◉</span>Fleet</a><a href={whatsappUrl("Hi Chalo Riders! I need help with a rental.")} target="_blank" rel="noreferrer"><MessageCircle size={17}/>Chat</a></nav>
    {selected&&<div className="sheet-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)closeEnquiry();}}><section className="enquiry-sheet" role="dialog" aria-modal="true" aria-labelledby="enquiry-title"><div className="sheet-handle"></div><div className="sheet-head"><div><span className="kicker">LET'S PLAN YOUR RIDE</span><h2 id="enquiry-title">{selected.name}</h2><p>Unit ID · {selected.id}</p></div><button className="sheet-close" onClick={closeEnquiry} aria-label="Close enquiry"><X size={20}/></button></div><div className="sheet-fields"><label>Pickup date<input type="date" required min={today()} value={pickupDate} onChange={e=>setPickupDate(e.target.value)}/></label><label>Pickup time<input type="time" required value={pickupTime} onChange={e=>setPickupTime(e.target.value)}/></label><label className="duration-field">Rental duration<select value={duration} onChange={e=>setDuration(e.target.value)}>{durations.map(hours=><option key={hours} value={hours}>{hours} hour{hours>1?"s":""}</option>)}</select></label></div><div className="estimate-card"><span>ESTIMATED RENTAL TOTAL</span>{estimate!==null?<><strong>₹{estimate.toLocaleString("en-IN")}</strong><small>₹{rate} × {duration} hours · {prettyDate(pickupDate)}</small></>:<><strong>{selected.id==="thar-jeep-01"?"Price on request":"Select a pickup date"}</strong><small>{selected.id==="thar-jeep-01"?"Our team will confirm the Thar rental price.":"Choose a date to calculate the estimate."}</small></>}</div><p className="sheet-disclaimer">This is an estimate, not a confirmed booking. Availability, final price and rental terms are confirmed by our team.</p><button className="btn btn-dark sheet-submit" onClick={sendEnquiry}>Continue on WhatsApp <ArrowRight size={17}/></button></section></div>}
  </main>;
}
