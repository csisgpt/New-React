import { useMutation, useQuery } from "@tanstack/react-query";
import { createPost, deletePost, fetchPosts } from "@/features/posts/api/posts";
import { queryClient } from "@/lib/query/client";

export function usePosts() {
  const postsQuery = useQuery({ queryKey: ["posts"], queryFn: fetchPosts });

  const createMutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deletePost(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });

  return { postsQuery, createMutation, deleteMutation };
}
