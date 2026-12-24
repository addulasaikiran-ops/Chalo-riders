export const fleet=[
{id:"suzuki-scooter-01",name:"Suzuki Scooter",type:"Scooter",category:"Easy city rides",seats:2,transmission:"Automatic",accent:"mint",symbol:"🛵",image:"https://cdn.motor1.com/images/mgl/L3v8nW/s3/2023-suzuki-access-125.jpg",imageAlt:"Suzuki Access 125 scooter",description:"A convenient, fuel-friendly choice for quick city trips and everyday errands."},
{id:"suzuki-scooter-02",name:"Suzuki Scooter",type:"Scooter",category:"Easy city rides",seats:2,transmission:"Automatic",accent:"peach",symbol:"🛵",image:"https://cdn.motor1.com/images/mgl/L3v8nW/s3/2023-suzuki-access-125.jpg",imageAlt:"Suzuki Access 125 scooter",description:"A convenient, fuel-friendly choice for quick city trips and everyday errands."},
{id:"suzuki-scooter-03",name:"Suzuki Scooter",type:"Scooter",category:"Easy city rides",seats:2,transmission:"Automatic",accent:"sky",symbol:"🛵",image:"https://cdn.motor1.com/images/mgl/L3v8nW/s3/2023-suzuki-access-125.jpg",imageAlt:"Suzuki Access 125 scooter",description:"A convenient, fuel-friendly choice for quick city trips and everyday errands."},
{id:"pulsar-bike-01",name:"Bajaj Pulsar",type:"Motorcycle",category:"Sporty rides",seats:2,transmission:"Manual",accent:"charcoal",symbol:"🏍️",image:"https://cdn.bajajauto.com/-/media/assets/bajajauto/bikes/bikelisting/pulsar/p-n-160.png",imageAlt:"Bajaj Pulsar NS160 motorcycle",description:"A sporty motorcycle for longer commutes and open-road plans."},
{id:"thar-jeep-01",name:"Mahindra Thar",type:"Jeep",category:"Adventure drives",seats:4,transmission:"Manual / confirm",accent:"sand",symbol:"🚙",image:"https://cdn-s3.autocarindia.com/Mahindra/thar/500_3317.JPG",imageAlt:"Mahindra Thar SUV",description:"An adventure-ready SUV for group outings and weekend drives."}
];
export const whatsappNumber=(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"919177704364").replace(/\D/g,"");
export const businessPhone=process.env.NEXT_PUBLIC_BUSINESS_PHONE||"";
export const businessLocation=process.env.NEXT_PUBLIC_BUSINESS_LOCATION||"Location shared on confirmation";
export function whatsappUrl(message){return "https://wa.me/"+whatsappNumber+"?text="+encodeURIComponent(message);}
