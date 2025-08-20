"use client";

import { routing } from "@/datas/routing";
import { NavButton } from "@/components/common";
import { useId } from "react";
import { useRouter } from "next/navigation";

export default function Nav() {
  const id = useId();
  const router = useRouter();

  console.log(router);
  return (
    <nav>
      {routing.map((item) => (
        <NavButton {...item} key={item.url + id} />
      ))}
    </nav>
  );
}
