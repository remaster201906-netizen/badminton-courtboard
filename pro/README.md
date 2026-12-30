# 🏸 코트보드 Pro — 배드민턴 모임 운영 플랫폼

카톡 오픈채팅방 기반 배드민턴 모임을 위한 **전 기능 무료 · 광고 지원** 운영 보드입니다.
기존 `badminton-courtboard` v1·v2를 한 곳에 몰아 넣지 않고, **모임(오픈채팅방)별로 완전히 분리된 공간**에서 씁니다.

## 주소

| 버전 | 주소 |
| --- | --- |
| 코트보드 **Pro** (이 앱) | https://remaster201906-netizen.github.io/badminton-courtboard/pro/ |
| 1버전 (변경 없음) | https://remaster201906-netizen.github.io/badminton-courtboard/ |
| 2버전 (변경 없음) | https://remaster201906-netizen.github.io/badminton-courtboard/v2/ |

> Pro는 같은 저장소의 `pro/` 폴더에서 배포합니다. 기존 v1(`index.html`)·v2(`v2/index.html`) 파일은 그대로이며 건드리지 않습니다.

## 핵심 동선 (버튼 최소화)

**운영진**
1. **[＋ 새 모임]** → 이름·지역·코트 수만 넣으면 끝. 초대 링크를 오픈채팅방에 공유.
2. **[👥 명단]** → **[📋 카톡 명단 붙여넣기]** — "이름 성별 급수 도착시각" 여러 줄을 그대로 붙여넣으면 명단 완성.
3. **[⚡ 팀 짜기]** — 2vs2 팀을 즉시 편성 (균형/성별/실력, 팀 섞기 강하게가 기본).
4. 코트 카드 **[경기 종료]** — 점수를 넣으면 다음 차례(대기 게임)가 그 코트로 자동 투입.
5. 코트별 **[⋯]** — 파트너 바꾸기 · 좌우 바꾸기 · 다른 코트와 교환 · 비우기.
6. 상단 **[⋯]** — 세션 변경·새 세션, 매칭 옵션, 알람(소리 테스트), 전광판·투표·초대 링크 복사.

**멤버 (전광판 `#live-{모임ID}`)**
- 링크를 열고 **내 이름 선택**만 하면 **알람 자동 ON** (🔔 알람 ON 뱃지).
- 운영진이 팀을 짜서 내가 코트에 올라가면 **코트 번호 · 파트너 · 상대**가 담긴 알람 모달 + 차임벨 3회 + 진동 + (허용 시) 브라우저 알림.
- **이 화면을 열어 두면** 배정 즉시 알려줘요. 화면 꺼짐 방지를 위해 Wake Lock을 시도합니다. (앱/탭을 완전히 닫으면 백그라운드 푸시는 제한돼요 — 정직한 한계)

## 실시간 동기화 (자동 3단계)

앱이 시작할 때 아래 순서로 자동 선택하고, 상단에 `🟢 실시간` / `⚪ 연결 대기` 뱃지로 표시합니다.

| 순위 | 방식 | 조건 |
| --- | --- | --- |
| 1 | **Firestore `pro_clubs/{모임ID}`** | `firestore.rules`에 `pro_clubs` 규칙이 배포돼 읽기/쓰기가 허용될 때 |
| 2 | **MQTT 릴레이** `wss://public.cloud.shiftr.io` (토픽 `cbpro/v1/...`, retained) | Firestore가 `permission-denied`일 때 즉시 기기 간 실시간 동기화 |
| 3 | **이 기기 저장(localStorage)** | 네트워크가 막힌 환경(미니앱 등) |

- 현재 `firestore.rules`에는 `pro_clubs` 규칙이 아직 배포되지 않아 **2번(릴레이)** 으로 동작합니다.
- **Firestore로 전환하려면**: 이 저장소 루트의 `firestore.rules`(기존 rooms·meets·profiles 규칙 그대로 + `pro_clubs` 추가)를 Firebase 콘솔 > Firestore > 규칙에 붙여넣고 [게시] (`firebase deploy --only firestore:rules`). 배포 후 새로고침하면 자동으로 Firestore를 씁니다.
- ⚠️ `pro/firestore.rules`는 **전체 규칙셋**입니다. `pro_clubs`만 있는 파일을 붙여넣으면 기존 v1·v2 접근이 사라지니 반드시 이 파일 전체를 붙여넣으세요.
- ⚠️ 공개 MQTT 릴레이 특성상 규칙 기반 접근제어는 없습니다. 모임 ID(6자리)를 아는 사람만 접근하지만, 민감한 개인정보는 명단에 두지 마세요. (입장 코드 역시 클라이언트 게이트입니다)

## 구조 (파일)

| 파일 | 설명 |
| --- | --- |
| `index.html` | 앱 전체 (홈·운영·기록·설정·전광판·투표 + 동기화 계층) |
| `ads.js` | 광고 슬롯 모듈 — `CBAdsConfig`에 AdFit/AdSense 코드만 넣으면 수익화 |
| `firebase-config.js` | Firebase 설정 (기존 badminton-courtboard 프로젝트, `pro_clubs`만 사용) |
| `firestore.rules` | 전체 보안 규칙셋 (기존 규칙 + `pro_clubs`) |
| `MONETIZATION.md` | 광고 전용 수익화 가이드 |

## 데이터 구조

- 모임 문서 1개(`pro_clubs/{모임ID}` 또는 릴레이 토픽 `cbpro/v1/club/{모임ID}`)에 모임 전체 저장.
- 필드: `name, region, day, time, intro, openChat, open, code, session, courtNums, players[], play{courts,queue,matches}, inquiries[], history[], rmem[], opt, createdAt`
- `players[]`: 이름, 성별(M/F/공백), 급수(왕초보/초심/D/C/B/A), 도착 예정 시각, 상태(pending 도착 전 / here 출석 완료 / rest 휴식 / leave 조퇴·퇴장)
- `play.courts/c{n}`: slots[4] (A팀 2 + B팀 2), startedAt / `play.queue[]`: 대기 게임 / `play.matches[]`: 경기 기록
- `cbpro/v1/dir/{모임ID}`: 홈 모임 목록용 요약(이름·지역·인원수 등)
- 로컬 캐시: `localStorage` `cbpro.c.{모임ID}`, `cbpro.index`, `cbpro.alarm`, `cbpro.member.{모임ID}`

## 주소 형식 (해시)

- `#club-{모임ID}` 운영 보드 / `#club-{모임ID}/record` 기록 / `#club-{모임ID}/setup` 설정
- `#vote-{모임ID}` 참석 투표 / `#live-{모임ID}` 전광판
- 잠금 모임의 초대 링크: `#join-{모임ID}-{코드}`, `#live-{모임ID}-{코드}`, `#vote-{모임ID}-{코드}`

## 개발·배포

빌드 과정이 없습니다. `work/courtboard-pro/` 파일을 고쳐 `work/badminton-courtboard-src/pro/`에 복사하고 커밋·푸시하면 1~2분 안에 반영됩니다.

```bash
# 로컬 미리보기
cd courtboard-pro && python3 -m http.server 8123
# 배포 (badminton-courtboard 저장소의 main 브랜치 → GitHub Pages)
cp -r courtboard-pro/* badminton-courtboard-src/pro/ && cd badminton-courtboard-src && git add -A && git commit -m "..." && git push
```

## 테스트

`work/courtboard-pro-tests/` — `test_v2.py`(운영진·멤버 2개 독립 컨텍스트 실시간 동기화·알람 검증), `test_other.py`(오프라인 폴백·기록·설정·게이트·투표). 스크린샷은 `work/courtboard-pro-tests/shots-v2/`.
