import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Frown } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-muted/20 text-center px-4">
      <div className="bg-background p-8 rounded-2xl shadow-xl border max-w-md w-full flex flex-col items-center">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6 text-red-500">
          <Frown size={48} />
        </div>
        <h1 className="text-4xl font-bold mb-2 text-foreground">404</h1>
        <h2 className="text-xl font-semibold mb-4 text-muted-foreground">Page Not Found</h2>
        <p className="text-muted-foreground mb-8">
          Oops! The page you are looking for doesn't exist or has been moved.
        </p>
        <Link href="/">
          <Button className="w-full" size="lg">
            Return to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}