import { Button } from "@/components/shadcn/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center gap-5 h-screen">
      <Link href={"/login"}>
        <Button variant={"default"}>Login</Button>
      </Link>
      Welcome to Landing page.
    </div>
  );
}
