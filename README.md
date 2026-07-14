# 공고 일정 관리

채용 공고 일정을 관리하는 Next.js + Supabase 앱. 이메일 인증 로그인 후 본인 계정에 연결된 공고만 볼 수 있고, PWA로 설치할 수 있습니다.

## 1. Supabase 프로젝트 설정

1. [supabase.com](https://supabase.com)에서 프로젝트를 생성합니다.
2. `Project Settings > API`에서 `Project URL`과 `anon public` 키를 확인합니다.
3. `SQL Editor`에서 `supabase/schema.sql` 내용을 실행해 `postings` 테이블과 RLS 정책을 생성합니다.
4. `Authentication > Providers > Email`에서 "Confirm email"이 켜져 있는지 확인합니다 (기본값 ON). 회원가입 시 확인 메일이 발송됩니다.
5. `Authentication > URL Configuration`의 `Redirect URLs`에 아래 주소를 추가합니다.
   - 로컬 개발: `http://localhost:3000/auth/callback`
   - 배포 후: `https://<your-vercel-domain>/auth/callback`

## 2. 환경 변수

`.env.local.example`을 참고해 `.env.local`을 채웁니다.

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## 3. 로컬 실행

```
npm install
npm run dev
```

`http://localhost:3000`에서 회원가입 후 메일함의 확인 링크를 클릭하면 로그인할 수 있습니다.

## 4. Vercel 배포

1. 이 저장소를 GitHub 등에 push합니다.
2. Vercel에서 New Project로 가져옵니다.
3. `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` 환경 변수를 등록합니다.
4. 배포 후 Supabase의 Redirect URLs에 실제 Vercel 도메인의 `/auth/callback`을 추가합니다.

## PWA

`public/manifest.webmanifest`와 `public/sw.js`로 오프라인 셸 캐싱 및 홈 화면 설치를 지원합니다. 아이콘은 `public/icons/`에 플레이스홀더로 생성되어 있으니 실제 로고로 교체하는 것을 추천합니다.
