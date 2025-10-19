import { supa } from "@/lib/supabase/client";

export async function signInWithPassword(payload: { email: string; password: string }) {
  const { data, error } = await supa.auth.signInWithPassword(payload);
  if (error) throw error;
  return data;
}

export async function signUp(payload: { email: string; password: string }) {
  const { data, error } = await supa.auth.signUp(payload);
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supa.auth.signOut();
  if (error) throw error;
}
