import { usePosts } from "@/features/posts/hooks/usePosts";

export default function PostList() {
  const { postsQuery, deleteMutation } = usePosts();

  if (postsQuery.isLoading) return <div>Loading posts…</div>;
  if (postsQuery.isError) return <div className="text-red-600">Failed to load posts</div>;

  const posts = postsQuery.data || [];

  return (
    <ul className="space-y-2">
      {posts.map((p) => (
        <li key={p.id} className="rounded-md border p-3">
          <div className="font-medium">{p.title}</div>
          {p.body && <div className="text-sm opacity-80">{p.body}</div>}
          <button
            className="text-xs underline mt-1"
            onClick={() => deleteMutation.mutate(p.id)}
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending ? "Deleting…" : "Delete"}
          </button>
        </li>
      ))}
      {posts.length === 0 && <li className="opacity-70">No posts yet</li>}
    </ul>
  );
}
