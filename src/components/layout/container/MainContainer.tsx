import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
}

export default function MainContainer({ children }: Props) {
  const baseStyle = `bg-[#e7e7e7] min-h-[100vh]`;
  return <main className={cn(baseStyle)}>{children}</main>;
}
