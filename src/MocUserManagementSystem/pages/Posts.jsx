import { useState } from "react";
import useFetchAxios from "../hooks/useFetchAxios";

export default function Posts() {
  const [page, setPage] = useState(1);

  const { data, loading, error, postData, deleteData } =
    useFetchAxios("/posts", {
      page,
      limit: 5,
      token: "fake-jwt-token", // optional
    });

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Posts</h1>

      <button
        onClick={() =>
          postData({ title: "New Post", body: "Axios + Tailwind" })
        }
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
      >
        Add Post
      </button>

      <div className="space-y-4">
        {data.map((post) => (
          <div
            key={post.id}
            className="border rounded p-4 shadow flex justify-between"
          >
            <h3 className="font-semibold">{post.title}</h3>
            <h4>{post.body}</h4>
            <button
              onClick={() => deleteData(post.id)}
              className="text-red-500"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 bg-gray-200 rounded"
        >
          Prev
        </button>
        <span>Page {page}</span>
        <button
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 bg-gray-200 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}
