import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { usePosts } from "@/features/posts/hooks/usePosts";

export default function PostForm() {
  const { createMutation } = usePosts();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    await createMutation.mutateAsync({ title, body });
    setTitle("");
    setBody("");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <Input placeholder="Body" value={body} onChange={(e) => setBody(e.target.value)} />
      <Button type="submit" disabled={createMutation.isPending}>
        {createMutation.isPending ? "Saving…" : "Create"}
      </Button>
      {createMutation.isError && (
        <div className="text-red-600 text-sm">{(createMutation.error as any)?.message}</div>
      )}
    </form>
  );
}
