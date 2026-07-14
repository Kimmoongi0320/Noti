"use client";

import { useState } from "react";
import type { Posting } from "@/lib/types";
import {
  formatDisplayDate,
  getPostingsForDate,
  postingRangeStart,
  sortByEndDateAsc,
  todayStr,
} from "@/lib/date";

type Tab = "upcoming" | "selected" | "all";

type Props = {
  postings: Posting[];
  selectedDate: string | null;
  onSelect: (posting: Posting) => void;
  onAdd: () => void;
};

export default function RightPanel({ postings, selectedDate, onSelect, onAdd }: Props) {
  const [tab, setTab] = useState<Tab>("upcoming");

  const today = todayStr();
  const upcoming = sortByEndDateAsc(postings.filter((p) => p.end_date >= today));
  const selectedList = selectedDate ? getPostingsForDate(postings, selectedDate) : [];
  const all = sortByEndDateAsc(postings);

  return (
    <aside className="panel panel-right">
      <div className="side-tabs">
        <button
          className={`side-tab ${tab === "upcoming" ? "active" : ""}`}
          onClick={() => setTab("upcoming")}
        >
          다가오는 공고
        </button>
        <button
          className={`side-tab ${tab === "selected" ? "active" : ""}`}
          onClick={() => setTab("selected")}
        >
          {selectedDate ? formatDisplayDate(selectedDate) : "선택한 날짜"}
        </button>
        <button
          className={`side-tab ${tab === "all" ? "active" : ""}`}
          onClick={() => setTab("all")}
        >
          전체 공고 목록
        </button>
      </div>

      <div className="side-tab-content scroll-area">
        {tab === "upcoming" ? (
          upcoming.length === 0 ? (
            <p className="empty-message">다가오는 공고가 없습니다.</p>
          ) : (
            <div className="upcoming-list">
              {upcoming.map((p) => (
                <div className="upcoming-item" key={p.id} onClick={() => onSelect(p)}>
                  <div className="upcoming-item-title">{p.title}</div>
                  <div className="upcoming-item-date">마감 {formatDisplayDate(p.end_date)}</div>
                </div>
              ))}
            </div>
          )
        ) : null}

        {tab === "selected" ? (
          <>
            {selectedDate ? (
              <div className="selected-date-header">
                <h2>{formatDisplayDate(selectedDate)}</h2>
                <button type="button" className="btn btn-ghost btn-small" onClick={onAdd}>
                  + 공고 추가
                </button>
              </div>
            ) : null}
            {!selectedDate ? (
              <p className="empty-message">날짜를 선택하면 해당 공고가 표시됩니다.</p>
            ) : selectedList.length === 0 ? (
              <p className="empty-message">해당 날짜에 등록된 공고가 없습니다.</p>
            ) : (
              <div className="selected-date-list">
                {selectedList.map((p) => (
                  <div className="selected-item" key={p.id} onClick={() => onSelect(p)}>
                    <div className="selected-item-title">{p.title}</div>
                    <div className="selected-item-date">
                      {formatDisplayDate(postingRangeStart(p))} ~ {formatDisplayDate(p.end_date)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : null}

        {tab === "all" ? (
          <div className="table-wrap">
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
                {all.map((p) => (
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
                      <button className="table-edit-btn" onClick={() => onSelect(p)}>
                        수정
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {all.length === 0 ? <p className="empty-message">등록된 공고가 없습니다.</p> : null}
          </div>
        ) : null}
      </div>
    </aside>
  );
}
