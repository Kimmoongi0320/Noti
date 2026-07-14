"use client";

import { useState, type FormEvent } from "react";
import type { Posting, PostingInput } from "@/lib/types";

type Props = {
  open: boolean;
  editingPosting: Posting | null;
  defaultDate: string | null;
  onClose: () => void;
  onSave: (input: PostingInput, id: string | null) => Promise<string | void>;
  onDelete: (id: string) => Promise<string | void>;
};

export default function PostingModal({ open, editingPosting, defaultDate, onClose, onSave, onDelete }: Props) {
  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <PostingForm
        key={editingPosting ? editingPosting.id : `new-${defaultDate || ""}`}
        editingPosting={editingPosting}
        defaultDate={defaultDate}
        onClose={onClose}
        onSave={onSave}
        onDelete={onDelete}
      />
    </div>
  );
}

type FormProps = {
  editingPosting: Posting | null;
  defaultDate: string | null;
  onClose: () => void;
  onSave: (input: PostingInput, id: string | null) => Promise<string | void>;
  onDelete: (id: string) => Promise<string | void>;
};

function PostingForm({ editingPosting, defaultDate, onClose, onSave, onDelete }: FormProps) {
  const [title, setTitle] = useState(editingPosting?.title ?? "");
  const [url, setUrl] = useState(editingPosting?.url ?? "");
  const [startDate, setStartDate] = useState(editingPosting?.start_date ?? "");
  const [endDate, setEndDate] = useState(editingPosting?.end_date ?? defaultDate ?? "");
  const [memo, setMemo] = useState(editingPosting?.memo ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    const trimmedTitle = title.trim();
    const trimmedUrl = url.trim();
    const trimmedMemo = memo.trim();

    if (!trimmedTitle || !trimmedUrl || !endDate) {
      setError("공고명, URL, 마감일은 필수 입력 항목입니다.");
      return;
    }

    if (startDate && startDate > endDate) {
      setError("시작일은 마감일보다 이후일 수 없습니다.");
      return;
    }

    setSaving(true);
    const result = await onSave(
      {
        title: trimmedTitle,
        url: trimmedUrl,
        start_date: startDate || null,
        end_date: endDate,
        memo: trimmedMemo || null,
      },
      editingPosting ? editingPosting.id : null
    );
    setSaving(false);

    if (result) {
      setError(result);
      return;
    }

    onClose();
  }

  async function handleDelete() {
    if (!editingPosting) return;
    setSaving(true);
    const result = await onDelete(editingPosting.id);
    setSaving(false);

    if (result) {
      setError(result);
      return;
    }

    onClose();
  }

  return (
    <div className="modal">
      <div className="modal-header">
        <h2>{editingPosting ? "공고 수정" : "공고 등록"}</h2>
        <button className="btn btn-ghost" aria-label="닫기" onClick={onClose} type="button">
          &times;
        </button>
      </div>

      <form className="modal-form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field-label">공고명 *</span>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="예: 프론트엔드 개발자 채용"
          />
        </label>

        <label className="field">
          <span className="field-label">공고 URL *</span>
          <input
            type="url"
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/job/123"
          />
        </label>

        <div className="field-row">
          <label className="field">
            <span className="field-label">시작일</span>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          </label>
          <label className="field">
            <span className="field-label">마감일 *</span>
            <input type="date" required value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </label>
        </div>

        <label className="field">
          <span className="field-label">메모</span>
          <textarea
            rows={3}
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="담당자, 채용 분야 등 참고 사항"
          />
        </label>

        {error ? <p className="form-error">{error}</p> : null}

        <div className="modal-actions">
          {editingPosting ? (
            <button type="button" className="btn btn-danger" onClick={handleDelete} disabled={saving}>
              삭제
            </button>
          ) : (
            <span />
          )}
          <div className="modal-actions-right">
            <button type="button" className="btn btn-ghost" onClick={onClose} disabled={saving}>
              취소
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              저장
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
