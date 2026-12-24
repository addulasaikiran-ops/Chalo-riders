export const fleet=[
{id:"suzuki-scooter-01",name:"Suzuki Scooter",type:"Scooter",category:"Easy city rides",seats:2,transmission:"Automatic",accent:"mint",symbol:"🛵",image:"https://cdn.suzukimotorcycle.co.in/public-live/uploads/product-gallery-images/original/30/special_Edition_green_white_Side_R01_P01.jpg",imageAlt:"Suzuki Access 125 scooter",description:"A convenient, fuel-friendly choice for quick city trips and everyday errands."},
{id:"suzuki-scooter-02",name:"Suzuki Scooter",type:"Scooter",category:"Easy city rides",seats:2,transmission:"Automatic",accent:"peach",symbol:"🛵",image:"https://cdn.motor1.com/images/mgl/L3v8nW/s3/2023-suzuki-access-125.jpg",imageAlt:"Suzuki Access 125 scooter",description:"A convenient, fuel-friendly choice for quick city trips and everyday errands."},
{id:"suzuki-scooter-03",name:"Suzuki Scooter",type:"Scooter",category:"Easy city rides",seats:2,transmission:"Automatic",accent:"sky",symbol:"🛵",image:"https://cdn.motor1.com/images/mgl/L3v8nW/s3/2023-suzuki-access-125.jpg",imageAlt:"Suzuki Access 125 scooter",description:"A convenient, fuel-friendly choice for quick city trips and everyday errands."},
{id:"pulsar-bike-01",name:"Bajaj Pulsar",type:"Motorcycle",category:"Sporty rides",seats:2,transmission:"Manual",accent:"charcoal",symbol:"🏍️",image:"https://images.hindustantimes.com/auto/img/2020/04/02/1600x900/Bajaj-Pulsar-NS160-blue-side_HT_auto_1585818094398_1585818094571.jpg",imageAlt:"Bajaj Pulsar NS160 motorcycle",description:"A sporty motorcycle for longer commutes and open-road plans."},
{id:"thar-jeep-01",name:"Mahindra Thar",type:"Jeep",category:"Adventure drives",seats:4,transmission:"Manual / confirm",accent:"sand",symbol:"🚙",image:"https://cdn-s3.autocarindia.com/Mahindra/thar/500_3313.JPG",imageAlt:"Mahindra Thar SUV",description:"An adventure-ready SUV for group outings and weekend drives."}
];
export function getHourlyRate(vehicle, date = new Date()) {
  if (vehicle.type === "Jeep" || vehicle.id === "thar-jeep-01") return null;
  const weekday = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", weekday: "short" }).format(date);
  const isWeekend = weekday === "Sat" || weekday === "Sun";
  if (vehicle.type === "Scooter") return isWeekend ? 100 : 80;
  if (vehicle.type === "Motorcycle") return isWeekend ? 120 : 100;
  return null;
}
export const whatsappNumber=(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"919177704364").replace(/\D/g,"");
export const businessPhone=process.env.NEXT_PUBLIC_BUSINESS_PHONE||"";
export const businessLocation=process.env.NEXT_PUBLIC_BUSINESS_LOCATION||"Location shared on confirmation";
export function whatsappUrl(message){return "https://wa.me/"+whatsappNumber+"?text="+encodeURIComponent(message);}
