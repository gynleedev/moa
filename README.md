# MOA · My Otaku Archive

내 굿즈를 차곡차곡 모아두는 로컬 우선(local-first) 굿즈 아카이브.

- 사이트: https://gynleedev.github.io/moa/
- 디자인 원본: `MOA.pen` (pen.dev)
- 웹 구현: `web/` — 빌드 없는 HTML · CSS · JavaScript

## 화면

- **내 컬렉션** — 검색·필터·정렬, 카드/목록 보기, 상세 기록 팝업(개별 기록, 수량 조절)
- **굿즈 아카이브** — 공통 상품 정보 탐색, 컬렉션·위시 연결, 새 상품 등록
- **위시리스트** — 우선순위·예상 총액·다음 발매, 구매 완료 시 컬렉션으로 이동
- **통계** — 월별 구매 차트, 종류·작품별 비중, 히트맵, 표 보기와 CSV 내보내기 (샘플 리포트 데이터)
- **설정** — 닉네임, 금액 숨김, JSON 백업·복원

모든 기록은 브라우저 localStorage에 저장돼요.

## 로컬 실행

```
python -m http.server 5178 --directory web
```

`main` 브랜치에 푸시하면 GitHub Actions가 `web/` 폴더를 GitHub Pages로 배포해요.
