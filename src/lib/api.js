const BASE_URL = "https://jsonplaceholder.typicode.com";

async function handleResponse(response) {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}

export async function getPosts(options = {}) {
  const { revalidate = 60 } = options;
  const res = await fetch(`${BASE_URL}/posts`, {
    next: { revalidate },
  });
  return handleResponse(res);
}

export async function getPost(id, options = {}) {
  const { cache = "force-cache" } = options;
  const res = await fetch(`${BASE_URL}/posts/${id}`, {
    cache,
  });
  return handleResponse(res);
}
