import type { Posting } from "@/lib/types";

export function pad2(n: number) {
  return n < 10 ? "0" + n : "" + n;
}

export function toDateStr(date: Date) {
  return date.getFullYear() + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate());
}

export function todayStr() {
  return toDateStr(new Date());
}

export function formatDisplayDate(dateStr: string | null | undefined) {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  return parts[0] + "." + parts[1] + "." + parts[2];
}

export function postingRangeStart(posting: Posting) {
  return posting.start_date || posting.end_date;
}

export function isDateInRange(dateStr: string, posting: Posting) {
  const start = postingRangeStart(posting);
  return dateStr >= start && dateStr <= posting.end_date;
}

export function getPostingsForDate(postings: Posting[], dateStr: string) {
  return postings.filter((p) => isDateInRange(dateStr, p));
}

export function sortByEndDateAsc(list: Posting[]) {
  return list.slice().sort((a, b) => {
    if (a.end_date < b.end_date) return -1;
    if (a.end_date > b.end_date) return 1;
    return 0;
  });
}
