# 🚀 Vercel 배포 단계별 가이드

## ✅ 1단계: GitHub 저장소 생성 (완료됨 - Git 커밋 완료)

로컬 Git 저장소는 이미 초기화되고 커밋되었습니다.

## 📤 2단계: GitHub에 코드 푸시

### 방법 A: GitHub 웹사이트에서 저장소 생성 후 푸시

1. **GitHub 접속**: https://github.com
2. **로그인** 후 우측 상단의 **"+"** 버튼 클릭 → **"New repository"** 선택
3. **저장소 설정**:
   - Repository name: `FluxNote` (또는 원하는 이름)
   - Description: `반응형 메모 앱`
   - Public 또는 Private 선택
   - **"Initialize this repository with a README" 체크 해제** (이미 README가 있음)
   - **"Add .gitignore" 선택 안 함** (이미 있음)
   - **"Choose a license" 선택 안 함**
4. **"Create repository"** 클릭
5. **GitHub에서 제공하는 명령어 중 "push an existing repository" 섹션 사용**

터미널에서 다음 명령어 실행:

```bash
git branch -M main
git remote add origin https://github.com/사용자명/FluxNote.git
git push -u origin main
```

> ⚠️ `사용자명`을 본인의 GitHub 사용자명으로 변경하세요!

### 방법 B: GitHub CLI 사용 (설치되어 있다면)

```bash
gh repo create FluxNote --public --source=. --remote=origin --push
```

---

## 🌐 3단계: Vercel 배포

### 3-1. Vercel 계정 생성

1. **Vercel 접속**: https://vercel.com
2. **"Sign Up"** 클릭
3. **"Continue with GitHub"** 선택 (GitHub 계정으로 간단히 가입)

### 3-2. 프로젝트 배포

1. Vercel 대시보드에서 **"Add New Project"** 클릭
2. **GitHub 저장소 목록**에서 `FluxNote` 선택
3. **프로젝트 설정 확인** (자동으로 감지됨):
   - **Framework Preset**: `Vite` ✅
   - **Root Directory**: `./` ✅
   - **Build Command**: `npm run build` ✅
   - **Output Directory**: `dist` ✅
   - **Install Command**: `npm install` ✅
4. **"Deploy"** 버튼 클릭
5. **배포 진행 상황 확인** (약 1-2분 소요)
6. **배포 완료!** 🎉

### 3-3. 배포 URL 확인

배포가 완료되면 다음과 같은 URL이 제공됩니다:
- 예: `https://fluxnote.vercel.app`
- 또는: `https://fluxnote-사용자명.vercel.app`

이 URL을 클릭하면 바로 앱을 사용할 수 있습니다!

---

## 🔄 4단계: 자동 배포 설정 (이미 활성화됨)

GitHub에 코드를 푸시하면 자동으로 Vercel에서 재배포됩니다!

### 테스트 방법:

1. 코드 수정
2. Git 커밋 및 푸시:
   ```bash
   git add .
   git commit -m "Update app"
   git push
   ```
3. Vercel에서 자동으로 재배포 시작됨

---

## 📝 배포 후 확인사항

배포가 완료된 후 다음을 확인하세요:

- [ ] 사이트가 정상적으로 로드되는가?
- [ ] 회원가입 기능이 작동하는가?
- [ ] 로그인 기능이 작동하는가?
- [ ] 메모 작성/수정/삭제가 작동하는가?
- [ ] 모바일에서도 정상 작동하는가?

---

## 🎨 커스텀 도메인 연결 (선택사항)

Vercel에서 무료로 커스텀 도메인을 연결할 수 있습니다:

1. Vercel 프로젝트 페이지에서 **"Settings"** → **"Domains"** 클릭
2. 원하는 도메인 입력
3. DNS 설정 안내에 따라 도메인 제공업체에서 설정
4. 완료!

---

## 🆘 문제 해결

### 빌드 실패 시

1. Vercel 대시보드에서 **"Deployments"** 탭 확인
2. 실패한 배포 클릭하여 로그 확인
3. 로컬에서 빌드 테스트:
   ```bash
   npm run build
   ```

### 환경 변수 필요 시

1. Vercel 프로젝트 → **"Settings"** → **"Environment Variables"**
2. 변수 추가
3. 재배포

---

## ✅ 완료!

이제 FluxNote가 전 세계 어디서나 접근 가능한 웹 앱으로 배포되었습니다!

