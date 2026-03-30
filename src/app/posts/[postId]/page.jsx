import PostDescription from "@/components/post-description/PostDescription";
import React from "react";
import { getPost } from "@/lib/api";

const page = async ({ params }) => {
  const { postId } = await params;
  
  let post;
  
  try {
    post = await getPost(postId);
  } catch (error) {
    console.error("Failed to fetch post:", error);
    throw error;
  }

  return <PostDescription post={post} />;
};

export default page;
