# 에이전트 작업 안내

Sumin Kim의 개인 홈페이지(정적 사이트) 저장소다. 홈페이지를 고치는 방법은 [README.md](README.md)에 있고, 여기에는 README에 없는 것만 적는다.

브랜치를 만들지 않고 `main`에서 바로 작업한다. 커밋과 push는 각각 요청받았을 때만 하며, `main`에 push하면 곧바로 배포된다.

## CV

- "CV 수정"은 `overleaf/main.tex` 수정이다. 홈페이지(`js/data.js`, `assets/suminkim_cv.pdf`)는 따로 요청받았을 때만 반영한다.
- `overleaf/`는 Overleaf 프로젝트를 받아 온 별도 git 저장소이고, 이 저장소의 `.gitignore`에 들어 있다. 거기서 push하면 Overleaf에 바로 반영된다.
- `overleaf/`에는 `main.tex`만 둔다. 그 저장소에는 `.gitignore`가 없어서 빌드 산출물이 Overleaf로 올라갈 수 있다.
- 수정한 뒤에는 출력 폴더를 `overleaf/` 밖으로 지정해 컴파일하고, 오류가 없는지와 페이지 수가 바뀌었는지 본다.

  ```bash
  cd overleaf && latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir="$TMPDIR/cv" main.tex
  ```

## CV 작성 규칙

- 영어로 쓰고, 모든 섹션은 최신 항목이 위에 온다.
- 날짜는 `Nov 2026`, 학기는 `Fall 2026` 형식이다.
- Publications는 `\pubentry{C번호}{제목}{저자}{학회}{수상}{링크}`를 쓴다. 링크 순서는 Paper, arXiv, Website, Code, Dataset이고, 프로젝트 페이지의 라벨은 `Website`다.
- Invited Talks는 ``\textbf{``제목''}, 기관`` 형식이다. 한국어 강연 제목은 영어로 옮겨 적는다.
- Reviewer는 학회마다 한 줄로 쓰고 연도를 `2026, 2027`처럼 오름차순으로 나열한다. 가장 최근에 연도가 추가된 학회를 맨 위에 둔다.

## 홈페이지

- 내용은 CV를 따라간다. CV를 먼저 고치고, 요청이 오면 `js/data.js`의 해당 배열에 같은 내용을 넣는다. 예외는 맨 아래 Athlete 섹션(`athlete`)과 Activities의 야구 동아리 두 항목으로, 홈페이지에만 있고 CV에는 넣지 않는다.
- push 전에 README의 두 절차를 확인한다. `js/data.js`, `js/main.js`, `index.html`을 고쳤으면 `node build.js`를 실행하고, CSS나 `main.js`를 고쳤거나 CV PDF, 링크 미리보기 이미지를 교체했으면 `?v=` 값을 바꾼다.
- `index.html`의 `data-render`, `data-i18n` 요소 안 글자는 `build.js`가 덮어쓰므로 직접 고치지 않는다. `og:title`과 `og:description`은 직접 정해 둔 문구이므로 바꾸지 않는다.
- 디자인: 서체는 IBM Plex Sans 하나만 쓰고, 빨간색은 수상이나 선정 같은 강조에만 쓴다. 가운뎃점(·)은 쓰지 않고, 브라우저 탭 제목은 `Sumin Kim`만 둔다.
- 화면 크기: 데스크톱과 태블릿 레이아웃은 확정된 상태다. 휴대폰용 변경은 `css/style.css`의 `@media (max-width: 40rem)` 블록 안에서만 한다. 마크업이 달라져야 하면 넓은 화면의 결과가 그대로이도록 `main.js`에 요소만 더한다(예: 강연 기관 앞 쉼표를 담은 `entry-comma`). 고친 뒤에는 375px, 820px, 1280px 폭에서 확인한다.
