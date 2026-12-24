"use server";
import {revalidatePath} from "next/cache";
import {requireAdmin} from "@/lib/admin";
export async function updateVehicleStatus(formData){const {supabase}=await requireAdmin();const id=String(formData.get("vehicle_id")||""),status=String(formData.get("status")||"");if(!id||!["available","maintenance","unavailable"].includes(status))return;const {error}=await supabase.from("vehicles").update({status}).eq("id",id);if(error)throw new Error("Could not update vehicle: "+error.message);revalidatePath("/admin");revalidatePath("/");}
export async function updateBookingStatus(formData){const {supabase}=await requireAdmin();const id=String(formData.get("booking_id")||""),status=String(formData.get("status")||"");if(!id||!["confirmed","rejected","completed","cancelled"].includes(status))return;const {error}=await supabase.from("bookings").update({status}).eq("id",id);if(error)throw new Error("Could not update booking: "+error.message);revalidatePath("/admin");}
export async function createBooking(formData){
 const {supabase}=await requireAdmin();
 const customer_name=String(formData.get("customer_name")||"").trim();
 const customer_phone=String(formData.get("customer_phone")||"").trim();
 const vehicle_id=String(formData.get("vehicle_id")||"").trim();
 const start_date=String(formData.get("start_date")||"");
 const end_date=String(formData.get("end_date")||"");
 if(!customer_name||!customer_phone||!vehicle_id||!start_date||!end_date)throw new Error("Complete all booking fields.");
 if(!/^\\+?[0-9 ()-]{8,20}$/.test(customer_phone))throw new Error("Enter a valid customer phone number.");
 if(Number.isNaN(Date.parse(start_date))||Number.isNaN(Date.parse(end_date))||end_date<start_date)throw new Error("Check the rental dates.");
 const {data:vehicle,error:vehicleError}=await supabase.from("vehicles").select("id,name").eq("id",vehicle_id).eq("status","available").single();
 if(vehicleError||!vehicle)throw new Error("That vehicle is not currently available.");
 const {data:overlap}=await supabase.from("bookings").select("id").eq("vehicle_id",vehicle_id).not("status","in","(rejected,cancelled)").lte("start_date",end_date).gte("end_date",start_date).limit(1);
 if(overlap?.length)throw new Error("This vehicle already has a booking in those dates.");
 const {error}=await supabase.from("bookings").insert({customer_name,customer_phone,vehicle_id,vehicle_name:vehicle.name,start_date,end_date,status:"pending"});
 if(error)throw new Error("Could not create booking: "+error.message);
 revalidatePath("/admin");
}
