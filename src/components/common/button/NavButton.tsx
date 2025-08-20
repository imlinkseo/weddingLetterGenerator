import { cn } from "@/lib/utils";
import { RoutingItem } from "@/types/baseTypes";
import Link from "next/link";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface Props extends RoutingItem {}

export default function NavButton({ url, name }: Props) {
  const baseStyle = `bg-[#101010] px-4 py-2 rounded-full text-white`;
  return (
    <Link href={url} className={cn(baseStyle)}>
      {name}
    </Link>
  );
}
