# FluxNote - 반응형 메모 앱

FluxNote는 React로 구축된 현대적이고 반응형 메모 작성 애플리케이션입니다.

## 주요 기능

- ✅ **회원가입 및 로그인**: 사용자 인증 시스템
- ✅ **메모 관리**: 메모 생성, 읽기, 수정, 삭제 (CRUD)
- ✅ **검색 기능**: 제목과 내용으로 메모 검색
- ✅ **반응형 디자인**: 모바일, 태블릿, 데스크톱 지원
- ✅ **로컬 스토리지**: 브라우저 로컬 스토리지를 사용한 데이터 저장

## 기술 스택

- **React 19** - UI 라이브러리
- **React Router** - 라우팅
- **Vite** - 빌드 도구
- **CSS3** - 스타일링 (반응형 디자인)

## 설치 및 실행

### 필수 요구사항

- Node.js 18 이상
- npm 또는 yarn

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`을 열어 앱을 확인할 수 있습니다.

### 프로덕션 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

### 프로덕션 미리보기

```bash
npm run preview
```

## 배포

### Vercel 배포

1. [Vercel](https://vercel.com)에 가입/로그인
2. GitHub에 프로젝트 푸시
3. Vercel 대시보드에서 "New Project" 클릭
4. GitHub 저장소 선택
5. 빌드 설정:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Deploy 클릭

### Netlify 배포

1. [Netlify](https://netlify.com)에 가입/로그인
2. GitHub에 프로젝트 푸시
3. Netlify 대시보드에서 "Add new site" > "Import an existing project" 클릭
4. GitHub 저장소 선택
5. 빌드 설정:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Deploy site 클릭

### GitHub Pages 배포

1. `vite.config.js`에 base 경로 추가 필요
2. GitHub Actions를 사용하여 자동 배포 설정

## 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── Login.jsx        # 로그인 컴포넌트
│   ├── Register.jsx     # 회원가입 컴포넌트
│   ├── NoteCard.jsx     # 메모 카드 컴포넌트
│   ├── NoteEditor.jsx   # 메모 편집기 컴포넌트
│   └── ProtectedRoute.jsx # 보호된 라우트 컴포넌트
├── contexts/            # React Context
│   └── AuthContext.jsx  # 인증 컨텍스트
├── pages/               # 페이지 컴포넌트
│   └── Notes.jsx        # 메모 페이지
├── App.jsx              # 메인 App 컴포넌트
└── main.jsx             # 진입점
```

## 사용 방법

1. **회원가입**: 처음 사용하는 경우 회원가입 페이지에서 계정을 생성합니다.
2. **로그인**: 이메일과 비밀번호로 로그인합니다.
3. **메모 작성**: "새 메모" 버튼을 클릭하여 메모를 작성합니다.
4. **메모 수정**: 메모 카드의 수정 버튼(✏️)을 클릭하여 수정합니다.
5. **메모 삭제**: 메모 카드의 삭제 버튼(🗑️)을 클릭하여 삭제합니다.
6. **메모 검색**: 상단 검색창에서 메모를 검색할 수 있습니다.

## 주의사항

- 현재 버전은 브라우저 로컬 스토리지를 사용하므로, 브라우저 데이터를 삭제하면 모든 데이터가 사라집니다.
- 프로덕션 환경에서는 백엔드 서버와 데이터베이스를 사용하는 것을 권장합니다.
- 비밀번호는 현재 평문으로 저장되므로, 프로덕션 환경에서는 암호화가 필요합니다.

## 라이선스

MIT
