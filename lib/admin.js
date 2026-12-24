import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
export async function requireAdmin(){
 const supabase=await createClient();if(!supabase)redirect("/admin/login?setup=1");
 const {data,error}=await supabase.auth.getClaims();const userId=data?.claims?.sub;
 if(error||!userId)redirect("/admin/login");
 const {data:admin,error:adminError}=await supabase.from("admin_users").select("user_id,role,display_name").eq("user_id",userId).maybeSingle();
 if(adminError||!admin||!["owner","admin","manager"].includes(admin.role))redirect("/admin/login?denied=1");
 return {supabase,admin,userId};
}
