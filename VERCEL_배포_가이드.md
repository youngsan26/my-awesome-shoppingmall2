# 🚀 Vercel 배포 완벽 가이드 (초보자용)

이 가이드는 완전 초보자를 위한 단계별 Vercel 배포 가이드입니다. 차근차근 따라하시면 됩니다!

---

## 📋 준비사항

1. **GitHub 계정** (없으면 https://github.com 에서 무료로 가입)
2. **Vercel 계정** (GitHub로 가입하면 됩니다)
3. **Git 설치** (이미 설치되어 있을 수 있습니다)

---

## 1단계: Git이 설치되어 있는지 확인하기

### Windows에서 확인하는 방법:

1. **PowerShell** 또는 **명령 프롬프트**를 엽니다
2. 다음 명령어를 입력합니다:
   ```bash
   git --version
   ```
3. 버전이 나오면 설치되어 있는 것입니다!
4. 만약 "git을 찾을 수 없습니다"라는 메시지가 나오면:
   - https://git-scm.com/download/win 에서 다운로드
   - 설치 후 컴퓨터를 재시작

---

## 2단계: 프로젝트를 GitHub에 업로드하기

### 2-1. GitHub에서 새 저장소 만들기

1. https://github.com 에 로그인
2. 오른쪽 위 **+** 버튼 클릭 → **New repository** 선택
3. 저장소 이름 입력 (예: `my-awesome-shoppingmall`)
4. **Public** 선택 (무료로 사용하려면 Public이 필요합니다)
5. **"Add a README file" 체크박스는 체크하지 마세요!** (이미 프로젝트가 있으므로)
6. **Create repository** 클릭

### 2-2. 프로젝트 폴더에서 Git 초기화 및 업로드

**PowerShell을 열고** 다음 명령어를 **순서대로** 입력하세요:

```bash
# 1. 프로젝트 폴더로 이동
cd D:\cursorstudy\PROJECTS\my-awesome-shoppingmall

# 2. Git 저장소 초기화
git init

# 3. 모든 파일 추가
git add .

# 4. 첫 번째 커밋 만들기
git commit -m "Initial commit: 쇼핑몰 프로젝트"

# 5. 메인 브랜치로 이름 변경
git branch -M main

# 6. GitHub 저장소 연결 (YOUR_USERNAME을 본인의 GitHub 사용자명으로 변경!)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 7. GitHub에 업로드
git push -u origin main
```

**⚠️ 주의사항:**
- `YOUR_USERNAME`: 본인의 GitHub 사용자명 (예: `johndoe`)
- `YOUR_REPO_NAME`: 2-1에서 만든 저장소 이름 (예: `my-awesome-shoppingmall`)
- 예시: `git remote add origin https://github.com/johndoe/my-awesome-shoppingmall.git`

**🔐 GitHub 인증:**
- 처음 push할 때 GitHub 사용자명과 비밀번호(또는 Personal Access Token)를 입력하라는 창이 나올 수 있습니다
- 비밀번호 대신 **Personal Access Token**을 사용해야 할 수 있습니다
  - GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
  - Generate new token → `repo` 권한 체크 → 생성 후 복사해서 비밀번호 대신 사용

---

## 3단계: Vercel에 배포하기

### 3-1. Vercel 가입하기

1. https://vercel.com 접속
2. **Sign Up** 클릭
3. **Continue with GitHub** 클릭 (GitHub 계정으로 로그인)
4. GitHub 권한 승인

### 3-2. 프로젝트 배포하기

1. Vercel 대시보드에서 **Add New...** → **Project** 클릭
2. **Import Git Repository** 섹션에서 방금 업로드한 GitHub 저장소 찾기
3. 저장소 옆의 **Import** 클릭
4. **Configure Project** 화면:
   - **Project Name**: 원하는 이름 (기본값 그대로도 OK)
   - **Framework Preset**: 자동으로 **Next.js**로 감지됨 ✅
   - **Root Directory**: `./` (기본값 그대로)
   - **Build Command**: `npm run build` (자동 감지됨)
   - **Output Directory**: `.next` (자동 감지됨)
   - **Install Command**: `npm install` (자동 감지됨)
5. **Deploy** 버튼 클릭! 🚀

### 3-3. 배포 완료! 🎉

1. 배포가 완료되면 (보통 1-2분 소요)
2. **Congratulations!** 메시지와 함께 배포된 사이트 URL이 표시됩니다
3. URL을 클릭하면 여러분의 쇼핑몰이 인터넷에 공개됩니다!
4. URL 형식: `https://your-project-name.vercel.app`

---

## 4단계: 자동 배포 설정 (이미 자동으로 설정됨!)

✅ **좋은 소식**: Vercel은 자동으로 GitHub와 연동되어 있습니다!

- GitHub 저장소에 코드를 push하면 **자동으로 재배포**됩니다
- 여러분은 코드만 수정하고 push하면 됩니다!

### 코드 수정 후 재배포하는 방법:

```bash
# 1. 프로젝트 폴더로 이동
cd D:\cursorstudy\PROJECTS\my-awesome-shoppingmall

# 2. 변경사항 추가
git add .

# 3. 커밋
git commit -m "설명: 무엇을 수정했는지"

# 4. GitHub에 업로드 (자동으로 Vercel이 재배포합니다!)
git push
```

---

## 🎯 자주 묻는 질문 (FAQ)

### Q1: 배포가 실패했어요!
**A:** 다음을 확인해보세요:
- 로컬에서 `npm run build`가 성공하는지 확인
- Vercel 대시보드의 **Deployments** 탭에서 에러 로그 확인
- `package.json`에 `build` 스크립트가 있는지 확인

### Q2: 환경 변수가 필요한데요?
**A:** Vercel 대시보드에서:
1. 프로젝트 선택 → **Settings** → **Environment Variables**
2. 변수 이름과 값 입력
3. **Save** 클릭
4. 자동으로 재배포됩니다

### Q3: 커스텀 도메인을 사용하고 싶어요!
**A:** Vercel 대시보드에서:
1. 프로젝트 선택 → **Settings** → **Domains**
2. 원하는 도메인 입력
3. Vercel이 제공하는 DNS 설정을 도메인 제공업체에 추가

### Q4: 무료 플랜의 제한이 있나요?
**A:** 개인 프로젝트에는 충분합니다:
- ✅ 무제한 프로젝트
- ✅ 무제한 배포
- ✅ 자동 HTTPS
- ✅ 글로벌 CDN
- ⚠️ 대역폭: 100GB/월 (일반적으로 충분함)

---

## 📝 체크리스트

배포 전에 확인하세요:

- [ ] 로컬에서 `npm run build` 성공
- [ ] `.env.local` 파일이 `.gitignore`에 포함되어 있음 (민감한 정보 보호)
- [ ] GitHub에 코드가 업로드됨
- [ ] Vercel 계정 생성 완료
- [ ] Vercel에서 프로젝트 배포 완료

---

## 🎉 완료!

축하합니다! 이제 여러분의 쇼핑몰이 전 세계 어디서나 접속 가능합니다!

**다음 단계:**
- 코드를 수정하고 `git push`만 하면 자동으로 업데이트됩니다
- Vercel 대시보드에서 배포 상태를 확인할 수 있습니다
- Analytics를 추가하여 방문자 통계를 확인할 수 있습니다

---

## 💡 도움이 필요하신가요?

- Vercel 공식 문서: https://vercel.com/docs
- Next.js 공식 문서: https://nextjs.org/docs
- GitHub 가이드: https://guides.github.com
