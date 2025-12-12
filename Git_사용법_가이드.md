# 📚 Git 사용법 완벽 가이드 (초보자용)

Git은 코드의 버전을 관리하는 도구입니다. 이 가이드를 따라하면 Git의 기본 사용법을 마스터할 수 있습니다!

---

## 🎯 Git이란?

Git은 코드의 변경 이력을 추적하고 관리하는 도구입니다.
- 코드를 저장하고
- 변경 사항을 기록하고
- 필요하면 이전 버전으로 돌아갈 수 있습니다

---

## 📋 Git 기본 명령어 순서

Git을 사용하는 기본 흐름은 다음과 같습니다:

```
1. 파일 수정
2. git add (변경사항 스테이징)
3. git commit (변경사항 저장)
4. git push (원격 저장소에 업로드)
```

---

## 🔍 1단계: 현재 상태 확인하기

변경된 파일이 있는지 확인하려면:

```bash
git status
```

**결과 예시:**
```
On branch main
Changes not staged for commit:
  modified:   src/App.jsx
  modified:   README.md

Untracked files:
  newfile.txt
```

**의미:**
- `modified`: 수정된 파일
- `Untracked`: 새로 만든 파일 (아직 Git이 추적하지 않음)

---

## ➕ 2단계: 파일 추가하기 (git add)

변경사항을 저장하려면 먼저 "스테이징 영역"에 추가해야 합니다.

### 방법 1: 모든 파일 추가
```bash
git add .
```
- 현재 폴더의 **모든 변경사항**을 추가합니다
- 가장 많이 사용하는 방법입니다

### 방법 2: 특정 파일만 추가
```bash
git add 파일이름
```

**예시:**
```bash
git add src/App.jsx
git add README.md
```

### 방법 3: 여러 파일 추가
```bash
git add 파일1 파일2 파일3
```

**예시:**
```bash
git add src/App.jsx README.md package.json
```

### 방법 4: 특정 폴더의 모든 파일 추가
```bash
git add src/
```

---

## 💾 3단계: 커밋하기 (git commit)

커밋은 변경사항을 "저장"하는 것입니다. 사진을 찍는 것과 비슷합니다!

### 기본 커밋 명령어
```bash
git commit -m "커밋 메시지"
```

**예시:**
```bash
git commit -m "로그인 기능 추가"
git commit -m "메모 삭제 버그 수정"
git commit -m "반응형 디자인 개선"
```

### 커밋 메시지 작성 팁

#### ✅ 좋은 커밋 메시지
- 간결하고 명확하게
- 무엇을 했는지 설명
- 한국어 또는 영어 모두 가능

**예시:**
```bash
git commit -m "회원가입 기능 구현"
git commit -m "Fix: 메모 검색 오류 수정"
git commit -m "Add: 다크모드 지원 추가"
git commit -m "Update: README 문서 업데이트"
```

#### ❌ 나쁜 커밋 메시지
```bash
git commit -m "수정"
git commit -m "asdf"
git commit -m "."
```
→ 나중에 뭘 했는지 기억이 안 납니다!

### 커밋 메시지 접두사 (선택사항)

일부 개발자들은 커밋 메시지 앞에 접두사를 붙입니다:

- `Add:` - 새 기능 추가
- `Fix:` - 버그 수정
- `Update:` - 기능 업데이트
- `Remove:` - 기능 제거
- `Refactor:` - 코드 리팩토링
- `Docs:` - 문서 수정

**예시:**
```bash
git commit -m "Add: 사용자 프로필 페이지"
git commit -m "Fix: 로그인 오류 해결"
git commit -m "Update: 메모 편집기 UI 개선"
```

---

## 📤 4단계: 원격 저장소에 푸시하기 (git push)

커밋한 내용을 GitHub 같은 원격 저장소에 업로드하려면:

```bash
git push
```

또는 처음 푸시할 때:
```bash
git push -u origin main
```

---

## 🔄 전체 과정 예시

### 예시 1: 파일 수정 후 커밋

```bash
# 1. 파일 수정 (에디터에서 작업)

# 2. 변경사항 확인
git status

# 3. 모든 변경사항 추가
git add .

# 4. 커밋
git commit -m "메모 검색 기능 개선"

# 5. GitHub에 업로드
git push
```

### 예시 2: 새 파일 추가 후 커밋

```bash
# 1. 새 파일 생성 (예: test.js)

# 2. 상태 확인
git status

# 3. 새 파일 추가
git add test.js

# 4. 커밋
git commit -m "Add: 테스트 파일 추가"

# 5. 푸시
git push
```

### 예시 3: 여러 파일을 각각 커밋

```bash
# 파일1 수정
git add 파일1.js
git commit -m "파일1 기능 추가"

# 파일2 수정
git add 파일2.js
git commit -m "파일2 버그 수정"

# 모두 푸시
git push
```

---

## 🛠️ 유용한 Git 명령어

### 커밋 히스토리 보기
```bash
git log
```
- 모든 커밋 기록을 볼 수 있습니다
- 나가려면 `q` 키를 누르세요

### 간단한 로그 보기
```bash
git log --oneline
```
- 한 줄로 간단하게 보여줍니다

### 마지막 커밋 수정하기
```bash
git commit --amend -m "새로운 메시지"
```
- 방금 한 커밋의 메시지를 수정합니다
- ⚠️ 이미 푸시한 커밋은 수정하지 않는 것이 좋습니다

### 커밋 취소하기 (파일은 그대로)
```bash
git reset --soft HEAD~1
```
- 마지막 커밋을 취소하지만 파일 변경사항은 유지합니다

### 변경사항 되돌리기
```bash
git checkout -- 파일이름
```
- 특정 파일의 변경사항을 취소합니다
- ⚠️ 주의: 되돌릴 수 없습니다!

---

## 📝 실전 연습

### 연습 1: 간단한 커밋

1. 파일 하나 수정하기
2. 상태 확인: `git status`
3. 추가하기: `git add .`
4. 커밋하기: `git commit -m "연습 커밋"`
5. 확인하기: `git log --oneline`

### 연습 2: 여러 단계 커밋

1. 파일 A 수정 → `git add 파일A` → `git commit -m "파일A 수정"`
2. 파일 B 수정 → `git add 파일B` → `git commit -m "파일B 수정"`
3. 모든 커밋 푸시: `git push`

---

## ⚠️ 주의사항

### 1. 커밋 전에 확인하기
```bash
git status
```
- 커밋하기 전에 항상 `git status`로 확인하세요
- 예상치 못한 파일이 포함되지 않았는지 확인

### 2. .gitignore 확인
- `node_modules`, `.env` 같은 파일은 커밋하면 안 됩니다
- `.gitignore` 파일에 추가되어 있는지 확인

### 3. 커밋 메시지는 명확하게
- 나중에 봤을 때 이해할 수 있도록 작성
- 무엇을, 왜 변경했는지 설명

### 4. 자주 커밋하기
- 작은 단위로 자주 커밋하는 것이 좋습니다
- 큰 변경사항을 한 번에 커밋하지 마세요

---

## 🎓 커밋 메시지 예시 모음

### 기능 추가
```bash
git commit -m "Add: 사용자 프로필 페이지 추가"
git commit -m "Add: 다크모드 토글 기능"
git commit -m "Add: 메모 즐겨찾기 기능"
```

### 버그 수정
```bash
git commit -m "Fix: 로그인 후 리다이렉트 오류 수정"
git commit -m "Fix: 메모 삭제 시 오류 해결"
git commit -m "Fix: 모바일에서 레이아웃 깨짐 수정"
```

### 개선
```bash
git commit -m "Update: 메모 검색 성능 개선"
git commit -m "Update: UI 디자인 개선"
git commit -m "Refactor: 코드 구조 개선"
```

### 문서
```bash
git commit -m "Docs: README 업데이트"
git commit -m "Docs: 배포 가이드 추가"
```

### 제거
```bash
git commit -m "Remove: 사용하지 않는 파일 삭제"
git commit -m "Remove: 불필요한 의존성 제거"
```

---

## 🔗 전체 워크플로우

일반적인 개발 흐름:

```bash
# 1. 작업 시작 전 (최신 코드 받기)
git pull

# 2. 파일 수정/작성

# 3. 변경사항 확인
git status

# 4. 변경사항 추가
git add .

# 5. 커밋
git commit -m "작업 내용 설명"

# 6. 원격 저장소에 업로드
git push

# 7. 반복!
```

---

## 💡 팁과 요령

### 1. 짧은 커밋 메시지 vs 긴 커밋 메시지

**짧은 메시지 (권장):**
```bash
git commit -m "로그인 기능 추가"
```

**긴 메시지 (상세 설명 필요 시):**
```bash
git commit -m "로그인 기능 추가

- 이메일/비밀번호 인증 구현
- 에러 처리 추가
- 자동 로그인 기능 포함"
```

### 2. 여러 파일을 논리적으로 그룹화

```bash
# UI 관련 파일들
git add src/components/*.jsx
git commit -m "Update: 컴포넌트 스타일 개선"

# 기능 관련 파일들
git add src/pages/Notes.jsx
git commit -m "Add: 메모 검색 기능"
```

### 3. 실수로 잘못된 파일 추가했을 때

```bash
# 스테이징 취소
git reset HEAD 파일이름

# 또는 모든 스테이징 취소
git reset
```

---

## 📚 요약

### 필수 명령어 3개
1. `git add .` - 변경사항 추가
2. `git commit -m "메시지"` - 커밋
3. `git push` - 업로드

### 기억할 점
- ✅ 커밋 전에 `git status`로 확인
- ✅ 명확한 커밋 메시지 작성
- ✅ 작은 단위로 자주 커밋
- ✅ 커밋 메시지는 나중을 위해 명확하게

---

## 🎉 연습 문제

다음 상황에서 어떻게 커밋할까요?

1. **README.md 파일을 수정했습니다**
   ```bash
   git add README.md
   git commit -m "Docs: README 업데이트"
   ```

2. **여러 파일을 수정했습니다 (로그인 관련)**
   ```bash
   git add .
   git commit -m "Fix: 로그인 기능 개선"
   ```

3. **새 컴포넌트를 만들었습니다**
   ```bash
   git add src/components/NewComponent.jsx
   git commit -m "Add: 새 컴포넌트 추가"
   ```

---

**이제 Git 커밋을 마스터했습니다!** 🎊

자주 사용하면 자연스럽게 익숙해집니다. 
궁금한 점이 있으면 언제든 물어보세요!

