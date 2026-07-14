"use client";

import { useCallback, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Posting, PostingInput } from "@/lib/types";
import Header from "@/components/Header";
import Calendar from "@/components/Calendar";
import UpcomingList from "@/components/UpcomingList";
import SelectedDatePanel from "@/components/SelectedDatePanel";
import PostingTable from "@/components/PostingTable";
import PostingModal from "@/components/PostingModal";

type Props = {
  userId: string;
  userEmail: string;
  initialPostings: Posting[];
};

export default function Dashboard({ userId, userEmail, initialPostings }: Props) {
  const [postings, setPostings] = useState<Posting[]>(initialPostings);
  const now = useMemo(() => new Date(), []);
  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPosting, setEditingPosting] = useState<Posting | null>(null);

  const refreshPostings = useCallback(async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("postings")
      .select("*")
      .order("end_date", { ascending: true });

    if (!error && data) {
      setPostings(data as Posting[]);
    }
  }, []);

  function openAddModal() {
    setEditingPosting(null);
    setModalOpen(true);
  }

  function openEditModal(posting: Posting) {
    setEditingPosting(posting);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingPosting(null);
  }

  function handlePrevMonth() {
    setCurrentMonth((m) => {
      if (m === 0) {
        setCurrentYear((y) => y - 1);
        return 11;
      }
      return m - 1;
    });
  }

  function handleNextMonth() {
    setCurrentMonth((m) => {
      if (m === 11) {
        setCurrentYear((y) => y + 1);
        return 0;
      }
      return m + 1;
    });
  }

  async function handleSave(input: PostingInput, id: string | null) {
    const supabase = createClient();

    if (id) {
      const { error } = await supabase.from("postings").update(input).eq("id", id);
      if (error) return error.message;
    } else {
      const { error } = await supabase.from("postings").insert({ ...input, user_id: userId });
      if (error) return error.message;
    }

    await refreshPostings();
  }

  async function handleDelete(id: string) {
    const supabase = createClient();
    const { error } = await supabase.from("postings").delete().eq("id", id);
    if (error) return error.message;

    await refreshPostings();
  }

  return (
    <div className="page">
      <Header userEmail={userEmail} onAddClick={openAddModal} />

      <main className="layout">
        <UpcomingList postings={postings} onSelect={openEditModal} />

        <Calendar
          postings={postings}
          year={currentYear}
          month={currentMonth}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
        />

        <aside className="panel panel-right">
          <SelectedDatePanel
            postings={postings}
            selectedDate={selectedDate}
            onSelect={openEditModal}
            onAdd={openAddModal}
          />
          <PostingTable postings={postings} onEdit={openEditModal} />
        </aside>
      </main>

      <PostingModal
        open={modalOpen}
        editingPosting={editingPosting}
        defaultDate={selectedDate}
        onClose={closeModal}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </div>
  );
}
