# FluxNote 무료 배포 가이드

이 문서는 FluxNote를 무료로 배포하는 여러 방법을 안내합니다.

## 🚀 추천 배포 플랫폼 (무료 티어 제공)

### 1. Vercel (가장 추천 ⭐)

**장점:**
- 설정이 매우 간단함
- 자동 HTTPS 제공
- GitHub 연동 시 자동 배포
- 빠른 CDN
- 무료 티어가 매우 관대함

**배포 방법:**

#### 방법 A: GitHub 연동 (권장)
1. GitHub에 프로젝트 푸시:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/사용자명/FluxNote.git
   git push -u origin main
   ```

2. [Vercel](https://vercel.com) 접속 및 회원가입 (GitHub 계정으로 간단히 가능)

3. "Add New Project" 클릭

4. GitHub 저장소 선택

5. 프로젝트 설정:
   - Framework Preset: Vite (자동 감지됨)
   - Build Command: `npm run build` (자동 설정됨)
   - Output Directory: `dist` (자동 설정됨)

6. "Deploy" 클릭

7. 약 1-2분 후 배포 완료! URL이 제공됩니다.

#### 방법 B: Vercel CLI 사용
```bash
npm install -g vercel
vercel
```
명령어를 실행하고 프롬프트에 따라 진행하면 됩니다.

---

### 2. Netlify

**장점:**
- Vercel과 유사한 기능
- 무료 티어 제공
- 드래그 앤 드롭 배포 가능

**배포 방법:**

#### 방법 A: GitHub 연동
1. GitHub에 프로젝트 푸시 (위와 동일)

2. [Netlify](https://netlify.com) 접속 및 회원가입

3. "Add new site" → "Import an existing project" 클릭

4. GitHub 저장소 선택

5. 빌드 설정 (자동 감지됨):
   - Build command: `npm run build`
   - Publish directory: `dist`

6. "Deploy site" 클릭

#### 방법 B: 드래그 앤 드롭
1. 프로젝트 빌드:
   ```bash
   npm run build
   ```

2. [Netlify Drop](https://app.netlify.com/drop) 접속

3. `dist` 폴더를 드래그 앤 드롭

4. 즉시 배포 완료!

---

### 3. GitHub Pages

**장점:**
- 완전 무료
- GitHub 저장소와 통합

**배포 방법:**

1. `vite.config.js`에 base 경로 추가 (이미 설정됨)

2. GitHub Actions 워크플로우 생성 필요

3. GitHub 저장소에 푸시

4. Settings → Pages에서 GitHub Actions 선택

**자동화 스크립트:**
```bash
npm install --save-dev gh-pages
```

`package.json`에 배포 스크립트 추가:
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

---

### 4. Surge.sh

**장점:**
- 매우 간단함
- 커맨드라인으로 빠른 배포

**배포 방법:**

1. Surge 설치:
   ```bash
   npm install -g surge
   ```

2. 프로젝트 빌드:
   ```bash
   npm run build
   ```

3. 배포:
   ```bash
   cd dist
   surge
   ```

4. 프롬프트에 따라 이메일과 비밀번호 입력

5. 도메인 이름 입력 (예: `fluxnote.surge.sh`)

---

### 5. Render

**장점:**
- 무료 티어 제공
- 자동 HTTPS

**배포 방법:**

1. [Render](https://render.com) 접속 및 회원가입

2. "New Static Site" 클릭

3. GitHub 저장소 연결

4. 설정:
   - Build Command: `npm run build`
   - Publish Directory: `dist`

5. "Create Static Site" 클릭

---

## 📊 플랫폼 비교

| 플랫폼 | 무료 티어 | 배포 속도 | 설정 난이도 | 추천도 |
|--------|----------|----------|-----------|--------|
| Vercel | ⭐⭐⭐⭐⭐ | 매우 빠름 | 매우 쉬움 | ⭐⭐⭐⭐⭐ |
| Netlify | ⭐⭐⭐⭐⭐ | 빠름 | 쉬움 | ⭐⭐⭐⭐⭐ |
| GitHub Pages | ⭐⭐⭐⭐⭐ | 보통 | 보통 | ⭐⭐⭐⭐ |
| Surge.sh | ⭐⭐⭐⭐ | 빠름 | 매우 쉬움 | ⭐⭐⭐⭐ |
| Render | ⭐⭐⭐⭐ | 보통 | 쉬움 | ⭐⭐⭐⭐ |

## 🎯 가장 빠른 배포 방법 (5분 안에 완료)

### Vercel 사용 (가장 추천)

1. **GitHub에 푸시** (아직 안 했다면):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/사용자명/FluxNote.git
   git push -u origin main
   ```

2. **Vercel 접속**: https://vercel.com

3. **GitHub로 로그인**

4. **"Add New Project" → 저장소 선택 → Deploy**

5. **완료!** URL이 제공됩니다.

## 🔧 배포 전 체크리스트

- [ ] `npm run build`가 성공적으로 실행되는지 확인
- [ ] 로컬에서 `npm run preview`로 빌드 결과 확인
- [ ] 모든 기능이 정상 작동하는지 테스트
- [ ] GitHub에 코드 푸시 완료

## 📝 참고사항

- 모든 플랫폼에서 **무료 HTTPS**가 자동으로 제공됩니다
- GitHub 연동 시 **자동 배포**가 가능합니다 (코드 푸시 시 자동 배포)
- 무료 티어는 일반적으로 충분합니다 (트래픽 제한 있음)
- 커스텀 도메인 연결도 무료로 가능합니다

## 🆘 문제 해결

### 빌드 실패 시
- `npm run build`를 로컬에서 먼저 테스트
- 에러 메시지 확인
- `node_modules` 삭제 후 `npm install` 재실행

### 라우팅 문제 (404 에러)
- SPA(Single Page Application) 설정 확인
- `vercel.json` 또는 `netlify.toml`의 rewrites 설정 확인

### 환경 변수 필요 시
- 각 플랫폼의 환경 변수 설정 메뉴 사용
- `.env` 파일은 Git에 커밋하지 않도록 주의

