import { requireAdmin } from "@/lib/admin";
import { fleet, groupFleet, withRates } from "@/lib/config";
import Dashboard from "./dashboard";
import { createBooking, updateBookingStatus, updateVehicleStatus, updateRates } from "./actions";

export const dynamic = "force-dynamic";

const COLUMNS = "id,customer_name,customer_phone,vehicle_id,vehicle_name,start_date,end_date,status,created_at";
const FILTERS = ["active", "pending", "confirmed", "completed", "cancelled", "rejected", "all"];

export default async function AdminPage({ searchParams }) {
  const { supabase, admin } = await requireAdmin();
  const { show } = await searchParams;
  const filter = FILTERS.includes(show) ? show : "active";

  let history = supabase.from("bookings").select(COLUMNS).order("created_at", { ascending: false }).limit(50);
  if (!["active", "all"].includes(filter)) history = history.eq("status", filter);

  const [vr, ar, hr, rr] = await Promise.all([
    supabase.from("vehicles").select("id,name,category,status,sort_order").order("sort_order"),
    supabase.from("bookings").select(COLUMNS).in("status", ["pending", "confirmed"]).order("start_date").limit(500),
    history,
    supabase.from("model_rates").select("model,weekday_rate,weekend_rate"),
  ]);

  return (
    <Dashboard admin={admin} filter={filter}
      models={groupFleet(withRates(fleet, rr.data || []))} ratesReady={!rr.error}
      vehicles={vr.data || []} active={ar.data || []} history={hr.data || []}
      today={new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date())}
      error={(vr.error || ar.error || hr.error)?.message}
      actions={{ createBooking, updateBookingStatus, updateVehicleStatus, updateRates }} />
  );
}
