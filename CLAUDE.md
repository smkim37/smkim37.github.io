# 에이전트 작업 안내

Sumin Kim의 개인 홈페이지(빌드 과정 없는 정적 사이트) 저장소다. 홈페이지 내용을 고치는 방법은 [README.md](README.md)에 있고, 여기에는 README에 없는 것만 적는다.

## "CV 수정"은 `overleaf/main.tex` 수정이다

- `overleaf/`는 Overleaf 프로젝트를 git으로 받아 온 **별도 저장소**다. 이 저장소의 `.gitignore`에 들어 있어서 GitHub에는 올라가지 않는다.
- CV를 고쳐 달라는 요청에는 `overleaf/main.tex`만 고친다. 홈페이지(`js/data.js`, `assets/suminkim_cv.pdf`)는 따로 요청받았을 때 반영한다.
- `overleaf/` 안에 `main.tex` 말고 다른 파일을 남기지 않는다. 그 저장소에는 `.gitignore`가 없어서 빌드 산출물이 Overleaf로 올라갈 수 있다.
- 커밋과 push는 요청받았을 때만 한다. `overleaf/`에서 push하면 Overleaf 프로젝트에 바로 반영된다.

## 수정 후 확인

출력 폴더를 `overleaf/` 밖으로 지정해서 컴파일하고, 오류가 없는지와 페이지 수가 바뀌었는지 본다.

```bash
cd overleaf && latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir="$TMPDIR/cv" main.tex
```

## CV 작성 규칙

- 영어로 쓴다. 모든 섹션은 최신 항목이 위에 온다.
- 날짜는 `Nov 2026`, 학기는 `Fall 2026` 형식이다.
- Publications는 `\pubentry{C번호}{제목}{저자}{학회}{수상}{링크}`를 쓴다. 링크 순서는 Paper, arXiv, Website, Code, Dataset이고, 프로젝트 페이지의 라벨은 `Website`다.
- Invited Talks는 ``\textbf{``제목''}, 기관`` 형식이다. 한국어 강연 제목은 영어로 옮겨 적는다.
- Reviewer는 학회마다 한 줄로 쓰고 연도를 `2026, 2027`처럼 오름차순으로 나열한다. 가장 최근에 연도가 추가된 학회를 맨 위에 둔다.

## 홈페이지와의 관계

홈페이지 내용은 CV를 따라간다. 예외는 맨 아래 Athlete(운동선수) 섹션(`js/data.js`의 `athlete`)으로, 홈페이지에만 있고 CV에는 넣지 않는다. CV를 먼저 고치고, 요청이 오면 `js/data.js`의 해당 배열에 같은 내용을 넣는다. CV PDF를 교체할 때는 README의 "Replace the CV or photo" 절차대로 `?v=YYYYMMDD` 값도 함께 바꾼다.
