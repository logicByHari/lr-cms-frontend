import Link from "next/link";
import { Button } from "@/components/shadcn/ui/button";
import { Home, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-muted/20 px-4">
      <div className="w-full max-w-2xl text-center">
        {/* 404 Illustration */}
        <div className="relative mb-8">
          <div className="text-[180px] font-bold leading-none text-muted/10 select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="rounded-full bg-primary/10 p-8">
              <Search className="size-20 text-primary/40" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4 mb-8">
          <h1 className="text-4xl font-bold tracking-tight">Page Not Found</h1>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            Oops! The page you&rsquo;re looking for doesn&rsquo;t exist. It
            might have been moved or deleted.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Button asChild size="lg">
            <Link href="/">
              <Home />
              Go Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="javascript:history.back()">
              <ArrowLeft />
              Go Back
            </Link>
          </Button>
        </div>

        {/* Additional Help */}
        <div className="mt-12 pt-8 border-t">
          <p className="text-sm text-muted-foreground">
            Need help?{" "}
            <Link
              href="/dashboard"
              className="text-primary hover:underline font-medium"
            >
              Visit Dashboard
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
