import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-xl font-semibold">
          MyApp
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-6">
          <Link to="/" className="hover:text-blue-500">
            Home
          </Link>
          <Link to="/privacy-policy" className="hover:text-blue-500">
            Privacy Policy
          </Link>
          <Link to="/terms-of-service" className="hover:text-blue-500">
            Terms
          </Link>
        </div>
      </div>
    </nav>
  );
}
