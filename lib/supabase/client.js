"use client";
import {createBrowserClient} from "@supabase/ssr";
let client;
export function createClient(){
 if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)throw new Error("Supabase is not configured. Add the project URL and publishable key.");
 if(!client)client=createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
 return client;
}
