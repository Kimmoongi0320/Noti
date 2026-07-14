"use client";

import type { Posting } from "@/lib/types";
import { formatDisplayDate, postingRangeStart, sortByEndDateAsc } from "@/lib/date";

type Props = {
  postings: Posting[];
  onEdit: (posting: Posting) => void;
};

export default function PostingTable({ postings, onEdit }: Props) {
  const sorted = sortByEndDateAsc(postings);

  return (
    <div className="right-section right-section-table">
      <h2>전체 공고 목록</h2>
      <div className="table-wrap scroll-area">
        <table className="posting-table">
          <thead>
            <tr>
              <th>공고명</th>
              <th>시작일</th>
              <th>마감일</th>
              <th>URL</th>
              <th>메모</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((p) => (
              <tr key={p.id}>
                <td>{p.title}</td>
                <td>{formatDisplayDate(postingRangeStart(p))}</td>
                <td>{formatDisplayDate(p.end_date)}</td>
                <td>
                  <a href={p.url} target="_blank" rel="noopener noreferrer">
                    바로가기
                  </a>
                </td>
                <td>{p.memo || ""}</td>
                <td>
                  <button className="table-edit-btn" onClick={() => onEdit(p)}>
                    수정
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sorted.length === 0 ? <p className="empty-message">등록된 공고가 없습니다.</p> : null}
    </div>
  );
}
