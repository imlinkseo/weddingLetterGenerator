import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
}

export default function BodyContainer({ children }: Props) {
  const baseStyle = `mx-auto my-0 w-full max-w-[480px] relative`;
  return <body className={cn(baseStyle)}>{children}</body>;
}
