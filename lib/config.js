export const fleet=[
{id:"suzuki-scooter-01",name:"Suzuki Scooter",type:"Scooter",category:"Easy city rides",seats:2,transmission:"Automatic",accent:"mint",symbol:"🛵",image:"https://cdn.suzukimotorcycle.co.in/public-live/uploads/product-gallery-images/original/30/special_Edition_green_white_Side_R01_P01.jpg",imageAlt:"Suzuki Access 125 scooter",description:"A convenient, fuel-friendly choice for quick city trips and everyday errands."},
{id:"suzuki-scooter-02",name:"Suzuki Scooter",type:"Scooter",category:"Easy city rides",seats:2,transmission:"Automatic",accent:"peach",symbol:"🛵",image:"https://cdn.motor1.com/images/mgl/L3v8nW/s3/2023-suzuki-access-125.jpg",imageAlt:"Suzuki Access 125 scooter",description:"A convenient, fuel-friendly choice for quick city trips and everyday errands."},
{id:"suzuki-scooter-03",name:"Suzuki Scooter",type:"Scooter",category:"Easy city rides",seats:2,transmission:"Automatic",accent:"sky",symbol:"🛵",image:"https://cdn.motor1.com/images/mgl/L3v8nW/s3/2023-suzuki-access-125.jpg",imageAlt:"Suzuki Access 125 scooter",description:"A convenient, fuel-friendly choice for quick city trips and everyday errands."},
{id:"pulsar-bike-01",name:"Bajaj Pulsar",type:"Motorcycle",category:"Sporty rides",seats:2,transmission:"Manual",accent:"charcoal",symbol:"🏍️",image:"https://images.hindustantimes.com/auto/img/2020/04/02/1600x900/Bajaj-Pulsar-NS160-blue-side_HT_auto_1585818094398_1585818094571.jpg",imageAlt:"Bajaj Pulsar NS160 motorcycle",description:"A sporty motorcycle for longer commutes and open-road plans."},
{id:"thar-jeep-01",name:"Mahindra Thar",type:"Jeep",category:"Adventure drives",seats:4,transmission:null,accent:"sand",symbol:"🚙",image:"https://images.pexels.com/photos/23939454/pexels-photo-23939454.jpeg?auto=compress&cs=tinysrgb&w=1400",imageAlt:"Black Mahindra Thar",photo:true,credit:{text:"Photo: Jisso Heby, Pexels",url:"https://www.pexels.com/photo/photo-of-a-black-mahindra-thar-suv-23939454/"},description:"An adventure-ready SUV for group outings and weekend drives."},
{id:"swift-car-01",name:"Maruti Suzuki Swift",type:"Car",category:"Car rides",seats:5,transmission:null,accent:"sky",symbol:"🚗",image:"https://commons.wikimedia.org/wiki/Special:FilePath/Suzuki_Swift_(2024)_hybrid_DSC_7922.jpg?width=1280",imageAlt:"Suzuki Swift hatchback",photo:true,credit:{text:"Photo: Alexander Migl, CC BY-SA 4.0",url:"https://commons.wikimedia.org/wiki/File:Suzuki_Swift_(2024)_hybrid_DSC_7922.jpg"},description:"A hatchback for family trips and longer drives."}
];
// Used until prices are saved from the admin page.
export const defaultRates = {
  "Suzuki Scooter": { weekday: 80, weekend: 100 },
  "Bajaj Pulsar": { weekday: 100, weekend: 120 },
  "Mahindra Thar": null,
  "Maruti Suzuki Swift": null,
};

// rows come from the model_rates table. A row with empty prices means "on request".
export function withRates(units, rows = []) {
  const saved = new Map(rows.map((r) => [r.model, r.weekday_rate === null ? null : { weekday: r.weekday_rate, weekend: r.weekend_rate }]));
  return units.map((u) => ({ ...u, rates: saved.has(u.name) ? saved.get(u.name) : defaultRates[u.name] ?? null }));
}

export const getRates = (vehicle) => vehicle.rates ?? null;

export function getHourlyRate(vehicle, date = new Date()) {
  const rates = getRates(vehicle);
  if (!rates) return null;
  const weekday = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", weekday: "short" }).format(date);
  return weekday === "Sat" || weekday === "Sun" ? rates.weekend : rates.weekday;
}

// Units that are switched on and have no booking touching these dates ("YYYY-MM-DD").
export function freeUnits(units, busy, from, to) {
  return units.filter((u) => u.enabled && !busy.some((b) => b.vehicle_id === u.id && b.start_date <= to && b.end_date >= from));
}
export const whatsappNumber=(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"919177704364").replace(/\D/g,"");
export const businessPhone=process.env.NEXT_PUBLIC_BUSINESS_PHONE||"+"+whatsappNumber;
export const businessLocation=process.env.NEXT_PUBLIC_BUSINESS_LOCATION||"Location shared on confirmation";
export function whatsappUrl(message){return "https://wa.me/"+whatsappNumber+"?text="+encodeURIComponent(message);}

// One entry per model. Units of the same model share a card.
export function groupFleet(units) {
  const groups = new Map();
  for (const unit of units) {
    const group = groups.get(unit.name);
    if (group) group.units += 1;
    else groups.set(unit.name, { ...unit, units: 1 });
  }
  return [...groups.values()];
}

const HOUR = 36e5;
export const MAX_HOURS = 24 * 30;

// Inputs are "YYYY-MM-DDTHH:mm" strings, always read as India time.
// Part hours round up; each hour is charged at the rate of the day it starts on.
export function estimateRental(vehicle, pickup, dropoff) {
  const start = Date.parse(pickup + ":00+05:30");
  const end = Date.parse(dropoff + ":00+05:30");
  if (Number.isNaN(start) || Number.isNaN(end)) return { error: "Choose a pickup and return time." };
  if (end <= start) return { error: "Return time must be after pickup time." };
  const hours = Math.ceil((end - start) / HOUR);
  if (hours > MAX_HOURS) return { error: "For more than 30 days, message us for a price." };
  if (!getRates(vehicle)) return { hours, total: null };
  let total = 0;
  for (let i = 0; i < hours; i++) total += getHourlyRate(vehicle, new Date(start + i * HOUR));
  return { hours, total };
}
