# 무료 배포 가이드

이 Next.js 프로젝트를 무료로 배포하는 방법들입니다.

## 🚀 방법 1: Vercel (가장 추천)

Vercel은 Next.js를 만든 회사이며, Next.js 프로젝트에 최적화되어 있습니다.

### 배포 단계:

1. **GitHub에 코드 업로드**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Vercel 가입 및 배포**
   - https://vercel.com 접속
   - GitHub 계정으로 로그인
   - "New Project" 클릭
   - GitHub 저장소 선택
   - 자동으로 설정 감지 (Next.js)
   - "Deploy" 클릭

3. **자동 배포**
   - GitHub에 push할 때마다 자동으로 재배포됩니다
   - 무료 플랜으로 충분합니다 (무제한 배포, 자동 HTTPS)

### Vercel 무료 플랜 혜택:
- ✅ 무제한 프로젝트
- ✅ 무제한 배포
- ✅ 자동 HTTPS
- ✅ 자동 CI/CD
- ✅ 글로벌 CDN
- ✅ 커스텀 도메인 지원

---

## 🌐 방법 2: Netlify

### 배포 단계:

1. **GitHub에 코드 업로드** (위와 동일)

2. **Netlify 배포**
   - https://netlify.com 접속
   - GitHub 계정으로 로그인
   - "Add new site" → "Import an existing project"
   - GitHub 저장소 선택
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - "Deploy site" 클릭

### Netlify 무료 플랜:
- ✅ 100GB 대역폭/월
- ✅ 자동 HTTPS
- ✅ 폼 처리
- ✅ 서버리스 함수

---

## 🚂 방법 3: Railway

### 배포 단계:

1. **Railway 가입**
   - https://railway.app 접속
   - GitHub 계정으로 로그인

2. **프로젝트 생성**
   - "New Project" → "Deploy from GitHub repo"
   - 저장소 선택
   - 자동으로 Next.js 감지

3. **환경 변수 설정** (필요시)
   - Settings → Variables에서 설정

### Railway 무료 플랜:
- ✅ $5 크레딧/월 (충분한 사용량)
- ✅ 자동 배포
- ✅ 커스텀 도메인

---

## 🎨 방법 4: Render

### 배포 단계:

1. **Render 가입**
   - https://render.com 접속
   - GitHub 계정으로 로그인

2. **Web Service 생성**
   - "New" → "Web Service"
   - GitHub 저장소 선택
   - 설정:
     - Build Command: `npm install && npm run build`
     - Start Command: `npm start`
   - "Create Web Service" 클릭

### Render 무료 플랜:
- ✅ 무료 티어 제공
- ✅ 자동 HTTPS
- ✅ 15분 비활성 시 슬리프 모드 (첫 요청 시 깨어남)

---

## 📝 배포 전 체크리스트

- [ ] `.env.local` 파일이 `.gitignore`에 포함되어 있는지 확인
- [ ] 환경 변수가 필요하면 배포 플랫폼에서 설정
- [ ] `package.json`의 빌드 스크립트 확인 (`npm run build`)
- [ ] 로컬에서 빌드 테스트: `npm run build && npm start`

---

## 🎯 추천 순서

1. **Vercel** - Next.js에 최적화, 가장 쉬움
2. **Netlify** - 안정적이고 기능이 많음
3. **Railway** - 더 많은 제어가 필요할 때
4. **Render** - 간단한 배포가 필요할 때

---

## 💡 팁

- 모든 플랫폼에서 GitHub 연동 시 자동 배포가 가능합니다
- 커스텀 도메인도 무료로 연결할 수 있습니다
- 환경 변수는 각 플랫폼의 설정에서 관리하세요
