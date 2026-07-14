"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Logo from "@/components/Logo";

type Props = {
  userEmail: string;
  onAddClick: () => void;
};

export default function Header({ userEmail, onAddClick }: Props) {
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="header">
      <div className="header-brand">
        <Logo />
        <h1>공고 일정 관리</h1>
      </div>
      <div className="header-actions">
        <span className="user-email">{userEmail}</span>
        <button className="btn btn-ghost" onClick={handleSignOut}>
          로그아웃
        </button>
        <button className="btn btn-primary" onClick={onAddClick}>
          공고 등록
        </button>
      </div>
    </header>
  );
}
