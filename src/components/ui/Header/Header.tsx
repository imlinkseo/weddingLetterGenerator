import { cn } from "@/lib/utils";
import Nav from "../Nav/Nav";
import { Logo } from "../Logo/Logo";

export default function Header() {
  const baseStyle = `flex justify-between items-center max-w-[480px] py-3 px-4 bg-white w-full fixed top-0`;
  return (
    <header className={cn(baseStyle)}>
      <Logo />
      <Nav />
    </header>
  );
}
