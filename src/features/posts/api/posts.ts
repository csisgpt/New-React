import { supa } from "@/lib/supabase/client";

export async function fetchPosts() {
  const { data, error } = await supa
    .from("posts")
    .select("id, title, body, created_at")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function createPost(payload: { title: string; body: string }) {
  const { data, error } = await supa.from("posts").insert(payload).select("*").single();
  if (error) throw error;
  return data;
}

export async function deletePost(id: string) {
  const { error } = await supa.from("posts").delete().eq("id", id);
  if (error) throw error;
  return { id };
}
