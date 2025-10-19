import PostForm from "@/features/posts/components/PostForm";
import PostList from "@/features/posts/components/PostList";

export default function DashboardPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section>
        <h2 className="text-lg font-semibold mb-2">Create Post</h2>
        <PostForm />
      </section>
      <section>
        <h2 className="text-lg font-semibold mb-2">Recent Posts</h2>
        <PostList />
      </section>
    </div>
  );
}
