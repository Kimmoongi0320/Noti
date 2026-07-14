"use client";

import type { Posting } from "@/lib/types";
import { getPostingsForDate, toDateStr, todayStr } from "@/lib/date";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const TOTAL_CELLS = 42;
const MAX_VISIBLE_EVENTS = 2;

type Props = {
  postings: Posting[];
  year: number;
  month: number; // 0-11
  selectedDate: string | null;
  onSelectDate: (date: string) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
};

export default function Calendar({
  postings,
  year,
  month,
  selectedDate,
  onSelectDate,
  onPrevMonth,
  onNextMonth,
}: Props) {
  const firstOfMonth = new Date(year, month, 1);
  const startDayIndex = firstOfMonth.getDay();
  const gridStart = new Date(year, month, 1 - startDayIndex);
  const today = todayStr();

  const cells = Array.from({ length: TOTAL_CELLS }, (_, i) => {
    const cellDate = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
    const cellDateStr = toDateStr(cellDate);
    return {
      date: cellDate,
      dateStr: cellDateStr,
      isOtherMonth: cellDate.getMonth() !== month,
      isNextMonth: cellDate.getTime() > firstOfMonth.getTime(),
      postings: getPostingsForDate(postings, cellDateStr),
    };
  });

  return (
    <section className="panel panel-center">
      <div className="calendar-controls">
        <button className="btn btn-ghost" aria-label="이전 달" onClick={onPrevMonth}>
          &lt;
        </button>
        <div className="month-label">
          {year}년 {month + 1}월
        </div>
        <button className="btn btn-ghost" aria-label="다음 달" onClick={onNextMonth}>
          &gt;
        </button>
      </div>

      <div className="weekday-row">
        {WEEKDAYS.map((w) => (
          <div className="weekday" key={w}>
            {w}
          </div>
        ))}
      </div>

      <div className="calendar-grid">
        {cells.map((cell) => {
          const classNames = ["day-cell"];
          if (cell.isOtherMonth) classNames.push("other-month");
          if (cell.dateStr === today) classNames.push("today");
          if (cell.dateStr === selectedDate) classNames.push("selected");

          const visible = cell.postings.slice(0, MAX_VISIBLE_EVENTS);
          const remaining = cell.postings.length - visible.length;

          return (
            <div
              key={cell.dateStr}
              className={classNames.join(" ")}
              onClick={() => {
                if (cell.isOtherMonth) {
                  if (cell.isNextMonth) {
                    onNextMonth();
                  } else {
                    onPrevMonth();
                  }
                }
                onSelectDate(cell.dateStr);
              }}
            >
              <div className="day-number">{cell.date.getDate()}</div>
              {cell.postings.length > 0 ? (
                <div className="day-events">
                  {visible.map((p) => (
                    <div
                      key={p.id}
                      className={"event-chip" + (p.end_date === cell.dateStr ? " is-deadline" : "")}
                      title={p.title}
                    >
                      {p.title}
                    </div>
                  ))}
                  {remaining > 0 ? <div className="event-more">+{remaining}건 더보기</div> : null}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
