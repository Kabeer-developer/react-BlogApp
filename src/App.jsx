import { Routes, Route, Link } from "react-router-dom";
import BlogList from "./BlogList";
import BlogDetail from "./BlogDetail";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <nav className="max-w-3xl mx-auto mb-6">
        <Link to="/" className="text-blue-500 font-bold text-xl">
          My Blog
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<BlogList />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
      </Routes>
    </div>
  );
}
