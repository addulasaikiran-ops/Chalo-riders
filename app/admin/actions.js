"use server";
import {revalidatePath} from "next/cache";
import {requireAdmin} from "@/lib/admin";
export async function updateVehicleStatus(formData){const {supabase}=await requireAdmin();const id=String(formData.get("vehicle_id")||""),status=String(formData.get("status")||"");if(!id||!["available","maintenance","unavailable"].includes(status))return;const {error}=await supabase.from("vehicles").update({status}).eq("id",id);if(error)throw new Error("Could not update vehicle: "+error.message);revalidatePath("/admin");}
export async function updateBookingStatus(formData){const {supabase}=await requireAdmin();const id=String(formData.get("booking_id")||""),status=String(formData.get("status")||"");if(!id||!["confirmed","rejected","completed","cancelled"].includes(status))return;const {error}=await supabase.from("bookings").update({status}).eq("id",id);if(error)throw new Error("Could not update booking: "+error.message);revalidatePath("/admin");}
