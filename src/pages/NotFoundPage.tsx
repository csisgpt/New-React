import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-2">404 - Not found</h1>
      <Link to="/" className="underline">Go home</Link>
    </div>
  );
}
