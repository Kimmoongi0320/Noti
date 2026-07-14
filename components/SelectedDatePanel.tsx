"use client";

import type { Posting } from "@/lib/types";
import { formatDisplayDate, getPostingsForDate, postingRangeStart } from "@/lib/date";

type Props = {
  postings: Posting[];
  selectedDate: string | null;
  onSelect: (posting: Posting) => void;
  onAdd: () => void;
};

export default function SelectedDatePanel({ postings, selectedDate, onSelect, onAdd }: Props) {
  const list = selectedDate ? getPostingsForDate(postings, selectedDate) : [];

  return (
    <div className="right-section right-section-selected">
      <div className="selected-date-header">
        <h2>{selectedDate ? formatDisplayDate(selectedDate) : "선택한 날짜"}</h2>
        {selectedDate ? (
          <button type="button" className="btn btn-ghost btn-small" onClick={onAdd}>
            + 공고 추가
          </button>
        ) : null}
      </div>
      <div className="selected-date-list scroll-area">
        {!selectedDate ? (
          <p className="empty-message">날짜를 선택하면 해당 공고가 표시됩니다.</p>
        ) : list.length === 0 ? (
          <p className="empty-message">해당 날짜에 등록된 공고가 없습니다.</p>
        ) : (
          list.map((p) => (
            <div className="selected-item" key={p.id} onClick={() => onSelect(p)}>
              <div className="selected-item-title">{p.title}</div>
              <div className="selected-item-date">
                {formatDisplayDate(postingRangeStart(p))} ~ {formatDisplayDate(p.end_date)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
