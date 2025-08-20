import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function SectionContainer({ children, className }: Props) {
  const baseStyle = ``;
  return <section className={cn(baseStyle, className)}>{children}</section>;
}
