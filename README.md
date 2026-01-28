# 의대 입시 전략 포털 - 공개 웹 도구

크몽 만족도 5.0의 의대 입시 전문가가 만든 80페이지 전자책 기반 **생기부 고급 분석 도구**입니다.

## 🚀 특징

- ✅ **로그인 불필요** - 누구나 즉시 사용 가능
- ✅ **클라이언트 측 분석** - 모든 로직이 브라우저에서 실행 (데이터 노출 없음)
- ✅ **4대 지능형 분석 지표** - Density, Depth, Self-Inquiry, Connectivity
- ✅ **모바일 최적화** - 반응형 디자인
- ✅ **즉시 배포 가능** - Vercel, Netlify, GitHub Pages 지원

## 📋 파일 구조

```
ebook_public_portal/
├── index.html          # 메인 웹 페이지 (모든 UI 포함)
├── analyzer.js         # 논리 밀도 분석 엔진 (순수 자바스크립트)
├── vercel.json         # Vercel 배포 설정
├── package.json        # 프로젝트 메타데이터
├── .gitignore          # Git 무시 파일
└── README.md           # 이 파일
```

## 🔧 로컬 테스트

```bash
# 간단한 HTTP 서버로 테스트
python -m http.server 8000
# 또는
npx http-server
```

브라우저에서 `http://localhost:8000` 접속

## 🌐 Vercel 배포 (추천)

### 방법 1: Vercel CLI 사용

```bash
# Vercel CLI 설치
npm install -g vercel

# 배포
vercel --prod
```

### 방법 2: GitHub 연동

1. GitHub에 저장소 생성
2. 코드 푸시
3. Vercel 대시보드에서 "New Project" → GitHub 저장소 선택
4. 자동 배포

### 방법 3: Vercel 웹 UI (드래그 앤 드롭)

1. https://vercel.com 접속
2. "New Project" → "Import from Git" 또는 폴더 드래그
3. 배포 완료

## 📦 배포 후 확인사항

- [ ] 공개 URL에 접속 가능한가?
- [ ] 로그인 없이 바로 분석 도구가 보이는가?
- [ ] 분석 기능이 정상 작동하는가?
- [ ] 모바일에서도 레이아웃이 잘 보이는가?
- [ ] 리포트 다운로드가 작동하는가?

## 🎯 사용 방법

1. 생기부 세특 문장을 텍스트 박스에 붙여넣기
2. "고급 분석하기" 버튼 클릭
3. 4대 지표 점수 확인
4. 처방 탭에서 개선안 확인
5. 리포트 다운로드 또는 공유

## 📊 분석 지표 설명

| 지표 | 설명 |
|------|------|
| **Density** | 형용사/부사 비중을 논리 구조로 치환 가능성 (0-10) |
| **Depth** | 교과 개념(L1) → 심화(L2) → 모델(L3) 단계 (0-10) |
| **Self-Inquiry** | 수동 학습 vs 능동 질문 vs 행동 비율 (0-10) |
| **Connectivity** | 이질적 학문의 논리적 결합도 (0-10) |

## 🔐 보안

- 모든 분석이 클라이언트 측에서 실행됨
- 서버 통신 없음
- 사용자 데이터 저장 없음
- HTTPS 자동 적용 (Vercel)

## 📝 라이선스

© 2026 Manus AI - 크몽 만족도 5.0 의대 입시 전문가

## 💬 문의

이 도구에 대한 피드백이나 개선 제안은 크몽 메시지를 통해 주세요.
