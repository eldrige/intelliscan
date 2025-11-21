import Link from "next/link";
import { Home, Stethoscope } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Stethoscope className="h-12 w-12 text-pink-500" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
            BreastScan AI
          </h1>
        </div>
        <h2 className="text-6xl font-bold text-gray-900 mb-4">404</h2>
        <p className="text-xl text-gray-600 mb-8">
          Page not found. The page you're looking for doesn't exist.
        </p>
        <Link href="/dashboard">
          <Button className="flex items-center gap-2 mx-auto">
            <Home className="h-4 w-4" />
            Go to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
}

