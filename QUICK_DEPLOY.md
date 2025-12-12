# 🚀 빠른 배포 가이드 (5분 완성)

## 방법 1: Vercel (가장 쉬움 ⭐⭐⭐⭐⭐)

### 단계별 가이드

1. **GitHub에 코드 푸시** (아직 안 했다면):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   # GitHub에서 새 저장소 생성 후
   git remote add origin https://github.com/사용자명/FluxNote.git
   git push -u origin main
   ```

2. **Vercel 접속**: https://vercel.com

3. **"Sign Up" → GitHub로 로그인**

4. **"Add New Project" 클릭**

5. **GitHub 저장소 선택** (FluxNote)

6. **프로젝트 설정 확인** (자동으로 감지됨):
   - Framework Preset: Vite ✅
   - Build Command: `npm run build` ✅
   - Output Directory: `dist` ✅

7. **"Deploy" 버튼 클릭**

8. **완료!** 약 1-2분 후 URL이 제공됩니다.
   - 예: `https://fluxnote.vercel.app`

### ✅ 장점
- 완전 무료
- 자동 HTTPS
- GitHub 푸시 시 자동 재배포
- 매우 빠른 CDN
- 커스텀 도메인 무료 연결 가능

---

## 방법 2: Netlify (드래그 앤 드롭)

### 옵션 A: GitHub 연동 (자동 배포)

1. GitHub에 코드 푸시 (위와 동일)

2. **Netlify 접속**: https://netlify.com

3. **"Sign up" → GitHub로 로그인**

4. **"Add new site" → "Import an existing project"**

5. **GitHub 저장소 선택**

6. **빌드 설정 확인** (자동 감지):
   - Build command: `npm run build`
   - Publish directory: `dist`

7. **"Deploy site" 클릭**

8. **완료!** URL 제공: `https://랜덤이름.netlify.app`

### 옵션 B: 드래그 앤 드롭 (가장 빠름)

1. **프로젝트 빌드**:
   ```bash
   npm run build
   ```

2. **Netlify Drop 접속**: https://app.netlify.com/drop

3. **`dist` 폴더를 브라우저로 드래그 앤 드롭**

4. **즉시 배포 완료!** 🎉

---

## 방법 3: Surge.sh (CLI 사용)

1. **Surge 설치**:
   ```bash
   npm install -g surge
   ```

2. **프로젝트 빌드**:
   ```bash
   npm run build
   ```

3. **배포**:
   ```bash
   cd dist
   surge
   ```

4. **프롬프트에 따라 입력**:
   - 이메일 입력
   - 비밀번호 입력 (처음 사용 시)
   - 도메인 입력 (예: `fluxnote.surge.sh`)

5. **완료!** `https://fluxnote.surge.sh` 접속 가능

---

## 🎯 추천 순서

1. **처음 배포하는 경우**: **Vercel** (가장 쉬움)
2. **빠르게 테스트하고 싶은 경우**: **Netlify Drop** (드래그 앤 드롭)
3. **CLI를 선호하는 경우**: **Surge.sh**

---

## 📝 배포 후 확인사항

배포 후 다음을 확인하세요:

- [ ] 사이트가 정상적으로 로드되는가?
- [ ] 회원가입이 작동하는가?
- [ ] 로그인이 작동하는가?
- [ ] 메모 작성/수정/삭제가 작동하는가?
- [ ] 모바일에서도 정상 작동하는가?

---

## 🔄 업데이트 배포

### Vercel/Netlify (GitHub 연동 시)
- 코드를 GitHub에 푸시하면 자동으로 재배포됩니다!

### Surge.sh
```bash
npm run build
cd dist
surge
```

---

## 🆘 문제 해결

### 빌드 실패
```bash
# 로컬에서 먼저 테스트
npm run build
npm run preview
```

### 404 에러 (라우팅 문제)
- `vercel.json` 또는 `netlify.toml` 파일이 있는지 확인
- 이미 설정되어 있으므로 문제없을 것입니다

### 배포 후 기능이 작동하지 않음
- 브라우저 개발자 도구(F12) → Console 탭에서 에러 확인
- 로컬에서는 작동하는지 확인

---

## 💡 팁

- **커스텀 도메인**: 모든 플랫폼에서 무료로 커스텀 도메인 연결 가능
- **자동 배포**: GitHub 연동 시 코드 푸시만으로 자동 배포
- **무료 티어**: 모든 플랫폼의 무료 티어로 충분합니다

