export const fleet=[
{id:"suzuki-scooter-01",name:"Suzuki Scooter",type:"Scooter",category:"Easy city rides",seats:2,transmission:"Automatic",accent:"mint",symbol:"🛵",description:"A convenient, fuel-friendly choice for quick city trips and everyday errands."},
{id:"suzuki-scooter-02",name:"Suzuki Scooter",type:"Scooter",category:"Easy city rides",seats:2,transmission:"Automatic",accent:"peach",symbol:"🛵",description:"A convenient, fuel-friendly choice for quick city trips and everyday errands."},
{id:"suzuki-scooter-03",name:"Suzuki Scooter",type:"Scooter",category:"Easy city rides",seats:2,transmission:"Automatic",accent:"sky",symbol:"🛵",description:"A convenient, fuel-friendly choice for quick city trips and everyday errands."},
{id:"pulsar-bike-01",name:"Bajaj Pulsar",type:"Motorcycle",category:"Sporty rides",seats:2,transmission:"Manual",accent:"charcoal",symbol:"🏍️",description:"A sporty motorcycle for longer commutes and open-road plans."},
{id:"thar-jeep-01",name:"Mahindra Thar",type:"Jeep",category:"Adventure drives",seats:4,transmission:"Manual / confirm",accent:"sand",symbol:"🚙",description:"An adventure-ready SUV for group outings and weekend drives."}
];
export const whatsappNumber=(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"").replace(/\\D/g,"");
export const businessPhone=process.env.NEXT_PUBLIC_BUSINESS_PHONE||"";
export const businessLocation=process.env.NEXT_PUBLIC_BUSINESS_LOCATION||"Location shared on confirmation";
export function whatsappUrl(message){return (whatsappNumber?"https://wa.me/"+whatsappNumber:"https://wa.me/")+"?text="+encodeURIComponent(message);}
