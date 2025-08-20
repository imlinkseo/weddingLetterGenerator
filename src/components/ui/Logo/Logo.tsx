import { cn } from "@/lib/utils";
import Link from "next/link";
import { Playball } from "next/font/google";

const playball = Playball({ subsets: ["latin"], weight: "400" });

export function Logo() {
  const baseStyle = `text-2xl font-semibold ${playball.className}`;
  return (
    <h1>
      <Link href="/" className={cn(baseStyle)}>
        mind sender
      </Link>
    </h1>
  );
}
