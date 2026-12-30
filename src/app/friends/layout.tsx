import type { ReactNode } from "react";
import { FriendsTabs } from "@/components/Navigation";

export default function FriendsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="pb-20">
      <div className="mx-auto w-full max-w-6xl px-4 pt-2 md:px-8"><FriendsTabs /></div>
      {children}
    </div>
  );
}
