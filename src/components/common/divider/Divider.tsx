import { cn } from "@/lib/utils";

export default function Divider() {
  const baseStyle = `block w-full h-[1px] bg-[#101010]`;
  return <span className={cn(baseStyle)}></span>;
}
