import {fleet,businessLocation} from "@/lib/config";
import {createClient as createSupabaseServer} from "@/lib/supabase/server";
import HomeClient from "./home-client";

export const dynamic="force-dynamic";

export default async function HomePage(){
  let visibleFleet=fleet;
  const supabase=await createSupabaseServer();
  if(supabase){
    const {data}=await supabase.from("vehicles").select("id").eq("status","available");
    if(data)visibleFleet=fleet.filter(vehicle=>data.some(row=>row.id===vehicle.id));
  }
  return <HomeClient vehicles={visibleFleet} businessLocation={businessLocation}/>;
}
