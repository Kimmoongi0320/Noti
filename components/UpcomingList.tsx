"use client";

import type { Posting } from "@/lib/types";
import { formatDisplayDate, sortByEndDateAsc, todayStr } from "@/lib/date";

type Props = {
  postings: Posting[];
  onSelect: (posting: Posting) => void;
};

export default function UpcomingList({ postings, onSelect }: Props) {
  const today = todayStr();
  const upcoming = sortByEndDateAsc(postings.filter((p) => p.end_date >= today)).slice(0, 8);

  return (
    <aside className="panel panel-left">
      <h2>다가오는 공고</h2>
      <div className="upcoming-list scroll-area">
        {upcoming.length === 0 ? (
          <p className="empty-message">다가오는 공고가 없습니다.</p>
        ) : (
          upcoming.map((p) => (
            <div className="upcoming-item" key={p.id} onClick={() => onSelect(p)}>
              <div className="upcoming-item-title">{p.title}</div>
              <div className="upcoming-item-date">마감 {formatDisplayDate(p.end_date)}</div>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
