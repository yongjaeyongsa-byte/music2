# 🎧 무드 뮤직

기분을 고르면 그 감정에 어울리는 노래를 추천해 주는 React + Vite 앱입니다.

- iTunes Search API로 노래 검색 (앨범 이미지, 곡명, 가수 이름 표시)
- 30초 미리 듣기
- ☆ 버튼으로 즐겨찾기 (LocalStorage 저장, 새로고침해도 유지)
- 감정에 따라 배경색 변경

## 1. 실행하기

```bash
npm install
npm run dev
```

터미널에 나오는 주소(예: http://localhost:5173)를 브라우저에서 열어 보세요.

## 2. GitHub Pages 배포하기

1. GitHub에 새 저장소를 만들고 이 프로젝트를 올립니다. (예: `mood-music`)
2. 터미널에서 배포 명령을 실행합니다.

   ```bash
   npm run deploy
   ```

   `gh-pages` 패키지가 `dist` 폴더를 `gh-pages` 브랜치에 올려 줍니다.
3. GitHub 저장소의 **Settings → Pages** 에서 Source를 `Deploy from a branch`, Branch를 `gh-pages` / `(root)` 로 설정합니다.
4. 몇 분 뒤 `https://<아이디>.github.io/<저장소이름>/` 에서 앱이 열립니다.

> `vite.config.js` 의 `base: './'` 설정 덕분에 저장소 이름이 경로에 붙어도 파일을 찾을 수 있어요.
