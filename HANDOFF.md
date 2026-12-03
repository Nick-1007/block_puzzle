# 프로젝트 인계서 (HANDOFF)

새 대화(프로젝트 작업 공간)에서 작업을 이어갈 때 이 파일을 기준으로 진행합니다.

## 현재 상태
- **프로젝트**: `NEON GRID 8x8` (설치 없이 PC/모바일에서 실행되는 8x8 블록 퍼즐 웹게임)
- **배포 주소**: `https://nick-1007.github.io/block_puzzle/` (GitHub Pages `main` 브랜치)
- **위치**: `C:/Users/galaxy/.gemini/antigravity/scratch/neon-block-puzzle`
- **완료된 구성**:
  - [index.html](index.html): 게임 UI, OG/Twitter 공유 메타태그(`assets/og-cover.jpg`), 스테이지 진행 바/갤러리/감상 모달, 하단 320x50 배너 광고 슬롯(`#ad-banner-slot`), 게임 오버/이어하기/기록 공유 모달, 게임 안내 및 개인정보처리방침 모달
  - [style.css](style.css): 반응형 다크 네온 UI, 해금 스테이지 배경 오버레이 & 글래스모피즘 스타일, 기록 공유 버튼
  - [game.js](game.js): 8x8 퍼즐 엔진, 마우스/터치 드래그(모바일 손가락 오프셋), 줄 클리어 미리보기, 콤보 점수, 파티클, Web Audio 효과음, `localStorage` 최고 점수·해금 스테이지 저장, 점수별 가상 K-pop 아이돌 스테이지 해금(150/500/1,200점), 이어하기(중앙 4x4 비우기), Web Share / 클립보드 점수 공유, 통계 이벤트 전송
  - [analytics.js](analytics.js): 무료 방문자/플레이 통계 어댑터 (`gtm` [`GTM-PB9T4BZ5`] / `ga4` / `cloudflare` 전환 구조, `game_start`/`stage_unlock`/`game_over`/`share_score`/`reward_revive` 이벤트)
  - `assets/`: 오리지널 가상 K-pop 아이돌 `루나(LUNA)` 스테이지 배경 3종 (`stage-1-studio.jpg`, `stage-2-showcase.jpg`, `stage-3-dome.jpg`) 및 링크 공유 썸네일(`og-cover.jpg`)
  - [ads.js](ads.js): 광고 어댑터 (`mock` / `adsense` / `crazygames` 전환 구조)
  - [README.md](README.md): 로컬 실행법, 무료 배포 방법, 수익화 현실 가이드
- **검증**: `node --check analytics.js`, `node --check ads.js`, `node --check game.js` 문법 검사 통과 및 라이브 주소(`https://nick-1007.github.io/block_puzzle/`) HTTP 200·콘솔 무오류 확인

## 목표 방향
- 서버 비용 0원(정적 웹 호스팅)으로 웹게임 사이트 또는 게임 포털에 배포해 소액 광고 수익 기반 만들기

## 다음 작업 후보
1. 직접 플레이 후 조작감·난이도·디자인 개선
2. 추가 요소 구현 (미션, 랭킹/공유 카드, 2번째 미니게임 추가 등)
3. GitHub Pages / Cloudflare Pages / itch.io 무료 배포 및 실제 광고 SDK 연결
