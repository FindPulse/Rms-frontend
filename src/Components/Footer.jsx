import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 border-t mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} MyApp. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <Link to="/privacy-policy" className="hover:text-blue-500">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-blue-500">
              Terms of Service
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
}
