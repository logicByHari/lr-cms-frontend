"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/shadcn/ui/button";
import { Home, RefreshCcw, AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-destructive/5 px-4">
      <div className="w-full max-w-2xl text-center">
        {/* Error Illustration */}
        <div className="relative mb-8">
          <div className="mx-auto w-fit rounded-full bg-destructive/10 p-8 ring-8 ring-destructive/5">
            <AlertTriangle className="size-24 text-destructive" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4 mb-8">
          <h1 className="text-4xl font-bold tracking-tight">
            Something Went Wrong
          </h1>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            We encountered an unexpected error. Don&rsquo;t worry, our team has
            been notified.
          </p>

          {/* Error Details (Development) */}
          {process.env.NODE_ENV === "development" && (
            <div className="mt-6 mx-auto max-w-xl">
              <details className="text-left bg-muted/50 rounded-lg p-4 border">
                <summary className="cursor-pointer font-medium text-sm mb-2 hover:text-primary">
                  Error Details (Development Only)
                </summary>
                <div className="text-xs text-muted-foreground space-y-2 mt-2">
                  <div>
                    <span className="font-semibold">Message:</span>
                    <p className="mt-1 font-mono bg-background p-2 rounded">
                      {error.message || "Unknown error"}
                    </p>
                  </div>
                  {error.digest && (
                    <div>
                      <span className="font-semibold">Digest:</span>
                      <p className="mt-1 font-mono bg-background p-2 rounded">
                        {error.digest}
                      </p>
                    </div>
                  )}
                </div>
              </details>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Button onClick={reset} size="lg">
            <RefreshCcw />
            Try Again
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/">
              <Home />
              Go Home
            </Link>
          </Button>
        </div>

        {/* Additional Help */}
        <div className="mt-12 pt-8 border-t">
          <p className="text-sm text-muted-foreground">
            If the problem persists,{" "}
            <Link
              href="/dashboard"
              className="text-primary hover:underline font-medium"
            >
              contact support
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
