import Link from "next/link";

export default function Home() {
  return (
    <div>
      <div className="flex flex-col min-h-screen items-center justify-center bg-gray-100 p-4">
        <h1>Home Page</h1>
        <div className="text-center">
          <Link
            href="/posts"
            className="mt-6 inline-block rounded bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            Posts
          </Link>
        </div>
      </div>
    </div>
  );
}
