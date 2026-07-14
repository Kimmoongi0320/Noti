import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Dashboard from "@/components/Dashboard";
import type { Posting } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: postings } = await supabase
    .from("postings")
    .select("*")
    .order("end_date", { ascending: true });

  return (
    <Dashboard
      userId={user.id}
      userEmail={user.email ?? ""}
      initialPostings={(postings as Posting[]) ?? []}
    />
  );
}
