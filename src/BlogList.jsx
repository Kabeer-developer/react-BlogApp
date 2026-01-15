import { Link } from "react-router-dom";

const blogs = [
  { id: 1, title: "React Basics", summary: "Learn React step by step" },
  { id: 2, title: "React Router", summary: "Client side routing explained" },
  { id: 3, title: "State & Props", summary: "Core React concepts" }
];

export default function BlogList() {
  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Blogs</h1>

      {blogs.map(blog => (
        <div key={blog.id} className="border-b py-3">
          <h2 className="text-xl font-semibold">{blog.title}</h2>
          <p className="text-gray-600">{blog.summary}</p>

          <Link
            to={`/blog/${blog.id}`}
            className="text-blue-500 text-sm"
          >
            Read More →
          </Link>
        </div>
      ))}
    </div>
  );
}
