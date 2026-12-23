# 탑 당구장 · 컴터 1대1 (독립판)

탑 당구장 게임에서 **컴터와 1대1 매치**만 떼어 낸 독립 게임입니다.

- `index.html` 하나로 실행 (그림·소리는 `bg/`, `icons/`, `sfx/`)
- 서버를 쓰지 않습니다. 단계·전적·쿠폰 기록은 **그 기기 브라우저에만** 저장됩니다
- 본 게임(SevenPokerClaude)과 기록이 섞이지 않습니다 (저장 이름 앞에 `tbcpu:`)

## 다시 만들기
본 게임 리포지토리에서 `sh web/make_pages.sh` 후
`python3 web/cpu_solo.py web/out/vs.html <gh-pages 폴더> <이 리포지토리 폴더>`
