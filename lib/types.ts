export type Posting = {
  id: string;
  user_id: string;
  title: string;
  url: string;
  start_date: string | null;
  end_date: string;
  memo: string | null;
  created_at: string;
};

export type PostingInput = {
  title: string;
  url: string;
  start_date: string | null;
  end_date: string;
  memo: string | null;
};
