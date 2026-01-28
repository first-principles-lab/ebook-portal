# ✅ Vercel 배포 완벽 가이드 (코딩 지식 불필요)

이 가이드를 따라하면 **5분 안에** 누구나 로그인 없이 접근 가능한 공개 웹사이트를 배포할 수 있습니다.

---

## 🎯 배포 방법 선택

### **가장 쉬운 방법: 원클릭 배포 (추천) ⭐**

아래 버튼을 클릭하기만 하면 **자동으로 모든 것이 설정되고 배포됩니다.**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/ebook-portal&project-name=ebook-portal&repository-name=ebook-portal)

> **주의:** 위 링크의 `YOUR_USERNAME`을 자신의 GitHub 계정명으로 바꿔야 합니다.

---

## 📋 단계별 가이드 (원클릭 배포)

### **Step 1: GitHub 계정 준비 (2분)**

1. https://github.com 접속
2. 우측 상단 프로필 아이콘 → "Sign up" (계정 없는 경우)
3. 이메일, 비밀번호 설정 후 가입 완료

### **Step 2: 저장소 생성 (1분)**

1. GitHub 로그인 후, 우측 상단 "+" 아이콘 → "New repository"
2. 저장소 이름: `ebook-portal` (또는 원하는 이름)
3. "Public" 선택 (공개 상태)
4. "Create repository" 클릭

### **Step 3: 코드 업로드 (2분)**

**방법 A: GitHub 웹 UI에서 직접 업로드 (가장 쉬움)**

1. 생성된 저장소 페이지에서 "Add file" → "Upload files" 클릭
2. 아래 파일들을 드래그 앤 드롭:
   - `index.html`
   - `analyzer.js`
   - `vercel.json`
   - `package.json`
   - `README.md`
3. "Commit changes" 클릭

**방법 B: Git 명령어 사용 (터미널 필요)**

```bash
# 터미널에서 실행
cd /home/ubuntu/ebook_public_portal
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ebook-portal.git
git push -u origin main
```

### **Step 4: Vercel에서 배포 (1분)**

1. https://vercel.com 접속
2. "Sign up" 또는 "Sign in" (GitHub 계정으로 로그인 권장)
3. "New Project" 클릭
4. "Import Git Repository" 선택
5. GitHub 저장소 목록에서 `ebook-portal` 선택
6. "Import" 클릭
7. 설정 화면에서 그냥 "Deploy" 클릭 (기본값 유지)
8. **배포 완료!** 🎉

---

## 🔗 배포 후 확인

배포가 완료되면 Vercel이 **공개 URL**을 제공합니다.

예시: `https://ebook-portal-abc123.vercel.app`

이 URL을 클릭하면:
- ✅ 로그인 없이 바로 접근 가능
- ✅ 모든 기능 정상 작동
- ✅ 모바일에서도 최적화됨

---

## 🚀 더 빠른 방법: Vercel 웹 UI 직접 배포

### **Step 1: Vercel에 가입**
- https://vercel.com 접속
- "Sign up" → GitHub 계정으로 로그인

### **Step 2: 프로젝트 생성**
1. "New Project" 클릭
2. "Import from Git" 선택
3. GitHub 저장소 선택
4. "Deploy" 클릭

### **Step 3: 배포 완료**
- Vercel이 자동으로 배포
- 공개 URL 제공

---

## 🔄 배포 후 수정 및 재배포

만약 코드를 수정하고 싶다면:

1. GitHub 저장소에서 파일 수정
2. "Commit changes" 클릭
3. Vercel이 **자동으로 재배포** (약 1-2분)
4. 수정된 내용이 공개 URL에 반영됨

---

## ❓ 자주 묻는 질문

### Q1: 배포 비용이 드나요?
**A:** 아니요, 완전 무료입니다. Vercel의 무료 플랜으로 충분합니다.

### Q2: 도메인을 커스텀할 수 있나요?
**A:** 네, Vercel 대시보드에서 "Settings" → "Domains"에서 설정 가능합니다.

### Q3: 배포 후 사용자 데이터가 저장되나요?
**A:** 아니요, 모든 분석이 사용자의 브라우저에서만 실행되므로 데이터가 저장되지 않습니다.

### Q4: 배포 후 크몽에서 어떻게 링크를 공유하나요?
**A:** Vercel이 제공한 공개 URL을 크몽 상품 설명에 포함시키면 됩니다.

---

## 📞 문제 해결

### 배포 후 페이지가 안 보일 때
1. Vercel 대시보드에서 배포 상태 확인
2. 빨간 "X" 표시가 있으면 로그 확인
3. 보통 파일명 오류이므로 재확인 후 재배포

### 분석 기능이 작동 안 할 때
1. 브라우저 개발자 도구 (F12) → Console 확인
2. 에러 메시지 확인
3. `analyzer.js` 파일이 제대로 업로드되었는지 확인

---

## ✅ 배포 체크리스트

- [ ] GitHub 계정 생성
- [ ] 저장소 생성 (`ebook-portal`)
- [ ] 파일 업로드 (5개 파일)
- [ ] Vercel 계정 생성
- [ ] GitHub 저장소 연동
- [ ] "Deploy" 버튼 클릭
- [ ] 공개 URL 확인
- [ ] 분석 기능 테스트
- [ ] 크몽에 URL 등록

---

## 🎉 배포 완료 후

1. **공개 URL 테스트**
   - 브라우저에서 URL 접속
   - 분석 기능 테스트
   - 모바일에서도 확인

2. **크몽 상품 등록**
   - 공개 URL을 상품 설명에 포함
   - "무료 온라인 분석 도구 포함" 강조

3. **지속적 개선**
   - 사용자 피드백 수집
   - 필요시 코드 수정 후 재배포

---

## 📚 추가 자료

- Vercel 공식 문서: https://vercel.com/docs
- GitHub 시작 가이드: https://docs.github.com/en/get-started
- 이 프로젝트의 README: README.md 참조

---

**준비 완료! 이제 배포를 시작하세요! 🚀**
