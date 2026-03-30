import React from "react";
import PostList from "@/components/post-listing/PostList";
import { getPosts } from "@/lib/api";

// Client side
// Request for the bundle JS
// GEt useQuery hook
// Api is getting called from client side
// Show loader and error handling
// Render it with data

// Server side api call
// Get data from server side
// Render it with data

const page = async () => {
  let posts = [];

  try {
    posts = await getPosts({ revalidate: 60 });
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    throw error;
  }

  return <PostList initialPosts={posts} />;
};

export default page;
