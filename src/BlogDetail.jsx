import { useParams, Link } from "react-router-dom";

const blogs = [
  { id: 1, title: "React Basics", content: "This post explains React basics..." },
  { id: 2, title: "React Router", content: "This post explains React Router..." },
  { id: 3, title: "State & Props", content: "This post explains state and props..." }
];

export default function BlogDetail() {
  const { id } = useParams();
  const blog = blogs.find(b => b.id === Number(id));

  if (!blog) {
    return <p className="text-center">Blog not found</p>;
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">{blog.title}</h1>
      <p className="text-gray-700 mb-6">{blog.content}</p>

      <Link to="/" className="text-blue-500">
        ← Back to Blogs
      </Link>
    </div>
  );
}
