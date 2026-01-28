# 🚀 빠른 시작 가이드 (5분 안에 배포 완료)

## 가장 쉬운 방법: 원클릭 배포

### 1️⃣ GitHub 계정 만들기 (없으면)
- https://github.com 접속
- "Sign up" 클릭
- 이메일, 비밀번호 입력 후 가입

### 2️⃣ 저장소 만들기
- GitHub 로그인 후 "+" → "New repository"
- 이름: `ebook-portal`
- "Public" 선택
- "Create repository"

### 3️⃣ 파일 업로드
- 저장소 페이지에서 "Add file" → "Upload files"
- 아래 5개 파일을 드래그 앤 드롭:
  ```
  index.html
  analyzer.js
  vercel.json
  package.json
  README.md
  ```
- "Commit changes" 클릭

### 4️⃣ Vercel에서 배포
- https://vercel.com 접속
- "Sign up" (GitHub 계정으로)
- "New Project" 클릭
- GitHub 저장소 `ebook-portal` 선택
- "Import" → "Deploy" 클릭

### 5️⃣ 배포 완료! 🎉
- Vercel이 공개 URL 제공
- 예: `https://ebook-portal-abc123.vercel.app`
- 이 URL을 크몽에 등록하면 끝!

---

## 📱 배포 후 확인사항

```
✅ 공개 URL에 접속 가능?
✅ 로그인 없이 바로 분석 도구 보임?
✅ 분석 기능 작동?
✅ 모바일에서도 잘 보임?
```

모두 "✅"면 배포 성공입니다!

---

## 🔗 배포 후 크몽 등록

배포된 URL을 크몽 상품 설명에 추가:

```
🎯 포함 내용:
- 80페이지 전자책 (PDF)
- 무료 온라인 분석 도구 (로그인 불필요)
  👉 [분석 도구 바로 가기] (여기에 URL 붙여넣기)
```

---

## ❓ 문제 발생 시

### 배포 후 페이지가 안 보일 때
→ Vercel 대시보드에서 배포 상태 확인 (보통 1-2분 소요)

### 분석 기능이 안 될 때
→ 브라우저 새로고침 (Ctrl+F5 또는 Cmd+Shift+R)

### 파일 수정 후 반영이 안 될 때
→ GitHub에서 파일 수정 후 "Commit" → Vercel이 자동 재배포

---

## 📞 더 자세한 가이드

`VERCEL_DEPLOYMENT_GUIDE.md` 파일 참조

---

**준비 완료! 지금 바로 배포하세요! 🚀**
