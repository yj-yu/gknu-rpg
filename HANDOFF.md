# HANDOFF: 경국대 RPG

국립경국대학교(Gyeongkuk National University) 안동캠퍼스 3D 캠퍼스 RPG. 2026-12-03 전국 국립대, 과학기술원 확장(지역중심 국립대)으로 만들었다. 처음에는 지거국 공용 엔진(kyungpook-rpg 4f82b85)을 복사했고, 같은 날 실제 안동캠퍼스 지도를 넣고 KAIST RPG의 캐릭터, 차, GTA식 놀이를 시립대 RPG(uos-rpg 59a6cd9) 이식본에서 옮겨 왔다.

## 지금 상태
- 공개 주소: https://yj-yu.github.io/gknu-rpg/ (main push → `.github/workflows/pages.yml` 배포. Settings → Pages → Source가 GitHub Actions)
- 지도: OSM 안동캠퍼스(캠퍼스 경계 way 792758132, 원점 128.7976E 36.5423N). 건물 384채, 캠퍼스 안 51채(이름 있는 것 35). 건물 이름은 OSM 이름에서 "국립경국대학교 " 앞머리를 뗐고 영어 이름은 `tools/site.json` overrides에 넣었다.
- 시작 위치: 정문(경동로) 안쪽 진입로, 북동쪽 캠퍼스를 본다(`school.js` start, yaw).
- 명소 6곳: 정문, 중앙광장, 역동서원(1567, 박물관 곁), 잔디광장, 대운동장, 뒷산 전망(고도 격자 최고점). 좌표는 OSM에서 뽑아 `content/roles.json`에 직접 적었다.
- 역할 4개(새내기, 대학원생, 교직원, 저녁 산책객)와 역할별 이야기 길, 학교 퀘스트 9개(공학관, 자연생명과학관, 인문사회, 예술, 기숙사, 박물관 등), 학교 이야기 8줄(`content/facts.json`, 출처 `docs/CONTENT.md`).
- KAIST에서 온 놀이: 사람 캐릭터 모델, 걷기/점프/주먹(F), 차 타기와 차 뺏기(E), 운전(W/S, A/D, Space 브레이크), 차종 넷(경차, 세단, SUV, 셔틀)과 로드스터, 경찰차와 수배 별, 보행자 싸움, 셔틀 운전 알바(정류장 8곳 중 가까운 것만), HP와 차량 내구도 HUD, KAIST 미니맵.

## 파일
| 파일 | 내용 |
| --- | --- |
| `index.html` | 껍데기. 스크립트 순서: three, config, school, i18n, world, campus-gta, campus-traffic, player, combat, fleet-specs, fleet-roadster, fleet-details, fleet-police-model, fleet-models, fleet-adapter, campus-olev-model, vehicles, wanted, shuttle-job, rpg, ui, roles, main |
| `school.js` | 학교 설정 `window.SCHOOL`(이름, 색, 시작, 칭호, 퀘스트 kind/rx, testBuilding) |
| `campus-gta.js` | KAIST 모듈이 기대하는 고리를 OSM 지도로 채움(학교 이름 없음, 시립대 uos-gta.js 일반화): `K.walkHeightAt`, `K.roadAt`(20m 격자), 물 관련 빈 값, `K.createShuttleRoute`(CampusTraffic.east 위 정류장) |
| `campus-traffic.js` | 학교 자료: `window.CampusTraffic`(차 고리 east/west/north/research/clinic/southwest/forecourt, 교차점, 택시 승강장, 세워 둔 차, 셔틀 정류장 stops)와 `window.CampusPeople`(보행자 모이는 건물 이름). 고리는 `python3 tools/traffic_loops.py residential,unclassified,service,tertiary,living_street`로 찾은 것. east는 두 고리(본관 쪽, 인문학관 쪽)를 공유 변 하나를 빼고 이어 붙인 큰 순환로 |
| `player.js`, `combat.js`, `vehicles.js`, `wanted.js`, `shuttle-job.js`, `fleet-*.js`, `campus-olev-model.js`, `ui.js`, `ui.css` | KAIST RPG(cdaf06f)에서 시립대 RPG를 거쳐 복사. 시립대 판과 다른 곳은 시작 위치와 저장 키(`SCHOOL.id`), 셔틀 이름과 버스 글씨(`SCHOOL.short`)뿐 |
| `rpg.js`, `roles.js`, `i18n.js`, `world.js`, `main.js` | 지거국 공용 엔진. `roles.js`는 KAIST HUD에 맞춰 `#qcol` 묶음을 뺐다 |
| `content/roles.json`, `content/facts.json`, `content/vehicles/distance.json` | 역할, 명소 / 학교 이야기와 건물 종류별 장면 / 차종별 원거리 실루엣 |
| `tools/site.json` | 원점, 범위, 캠퍼스 경계, 건물 종류 정규식, 이름 손질(overrides: n 이름, en 영어, fl 층) |
| `tests/boot.js`, `tests/roles.js`, `tests/gta.js` | 부팅(데스크톱, 휴대폰 영어판), 역할 길, 차 뺏기와 운전 |

## 지도 메모
- OSM에 층수가 거의 없어 대부분 기본값 4층(기숙사 6). 확인한 층수가 생기면 `site.json` overrides에 fl을 넣고 `python3 tools/build_campus.py`.
- 역동서원 건물들(박물관 남쪽 -17, -150 근처 이름 없는 작은 동 9채)은 OSM에 이름이 없어 2층 상자로 서 있다. 한옥 지붕을 올리면 좋다(그래픽 다음 할 일).
- 정문 진입로는 경동로(primary)에 붙은 막다른 길이라 셔틀은 들어가지 않는다. 셔틀 "정문 쪽" 정류장은 진입로가 순환로와 만나는 곳.

## 다음 할 일
1. 그래픽: 역동서원 한옥 지붕과 담, 박물관 야외 석물, 정문 문주, 언덕 계단식 배치 느낌
2. 학식(교직원 식당, 학생회관) 카드, 걷는 사람 대화(시립대 npc.js), 함께 걷기(net.js)
3. 예천캠퍼스는 별도 지도로 나중에
4. 엔진 변경을 다른 국립대 저장소로 옮길 때: `campus-gta.js`와 KAIST 복사 파일은 학교 이름이 없으니 그대로, 학교마다 `campus-traffic.js`만 새로 만든다

## 상징물과 로딩 화면
- `mascot.js`: `SCHOOL.mascot`(kind, name, about, 색, cast)을 읽어 상징물을 낮은 폴리곤 도형으로 만들어 캠퍼스에 풀어 놓는다(캐릭터마다 InstancedMesh 하나). 다가가면 인사하고 처음 만날 때 경험치, 모두 만나면 보너스.
- `loading.js`: 학교 색(`SCHOOL.colors`), 이름, 상징물 3D 미리 보기, `content/facts.json` 상식과 꿀팁. API `window.KaistLoading`.
- 학교별 값은 `school.js` 끝의 `school-mascot` 블록. kind 목록은 mascot.js 머리말. 공식 마스코트가 없는 학교는 이름에 "(게임 창작)"을 붙인다.

## 생활 기능

| 파일 | 학교마다? | 내용 |
| --- | --- | --- |
| `campus-audio.js`, `campus-food.js`, `campus-critters.js`, `campus-daily.js`, `campus-photo.js`, `campus-lamps.js` | 같음 | 생활 기능. 파일 없는 Web Audio 소리(🔊), 식당 카드의 학식 버프(K.speedMul, 체력 회복, 하루 세 끼), 고양이와 비둘기(InstancedMesh, E로 쓰다듬기), 오늘의 도전 3개(🎯, K.clock.day마다), 사진(P, 사진첩 Shift+P, 📷), 큰길 가로등(InstancedMesh 2개, 밤에 발광). ui.js가 카드를 열 때 `K.emit("card", {B, res, row})`를 내서 카드에 단추를 단다. 저장 키는 `SCHOOL.id + ".food"` 처럼 학교별. 테스트 `tests/featurestest.js`, 다른 저장소에는 `gen/add_features.py` |
| `campus-talk.js`, `campus-encounters.js` | 같음 | 걷는 사람(K.combat.pedestrians)에게 E로 말 걸기, 가끔 심부름 부탁(K.errand: 목적지 빛기둥, 남은 거리와 시간). 돌발 사건(K.encounters.spawn: 잃어버린 지갑, 버스킹, 소나기)이 몇 분마다, 자동 테스트에서는 꺼짐. 걷는 사람이 붙을 건물은 school-routes.js가 `window.CampusPeople`로 정한다(학교 파일에 있으면 그것). 테스트 `tests/talktest.js` |
| `campus-travel.js` | 같음 | 캠퍼스 여권과 여행. 허브(yj-yu/univ-rpg)의 passport.js(localStorage `univ.passport.v1`, 같은 출처라 모든 게임이 공유)를 불러 쓰고, 못 불러오면 같은 형식의 대체판. 시작 때 stamp(SCHOOL.id), 학교 XP를 Passport.xp로. 🧭 창은 허브 games.json의 캠퍼스를 가나다 순으로 보여 주고 Passport.travel로 이동(멀티 방에 있으면 ?room=&autojoin=1). ?from=으로 오면 환영과 첫 방문 30 XP. 멀티 이름과 여권 이름을 서로 채운다. SCHOOL.id는 games.json id와 같아야 한다. 테스트 `tests/traveltest.js` |
| `campus-chat.js`, `server/chat.js` | 같음 | 쉬운 온라인과 전체 채팅. 시작 2.5초 뒤 이 학교 광장 방(plaza)에 여권 이름으로 자동 접속(localStorage `univ.online`=off면 안 함, 자동 테스트에서도 안 함). 같은 서버 `/ws?chat=1`(Cloudflare ChatHub DO 하나, 로컬은 index.js)로 모든 캠퍼스 한 채널, 최근 80개 기록, 200자, 1.5초에 한 번. 탭: 전체, 우리 학교, 우리 방. T 키, 💬. 테스트 `node tests/chattest.js`, `node --test server/chat.test.js` |

- `campus-clock.js`: 게임 시계(K.clock: hour, day, night, setTime)와 아침 저녁 하늘빛. 키 `SCHOOL.id + ".worldclock.v1"`. HUD에 시각과 빠르기 단추. 오늘의 도전, 가로등이 이 시계를 읽는다.

## 휴대폰 성능과 살아 있는 사람(2026-12-03)
- `campus-perf.js`: 휴대폰이나 `?gfx=low`면 도는 차를 220m 안에서만 그린다(`K.trafficRange`, vehicles.js `displayTraffic`가 읽음). 차와 사람 수는 줄이지 않는다. 멀티플레이(campus-session.js)가 번호로 맞추므로 모든 기기에서 같아야 한다. 걷는 사람은 InstancedMesh라 그리기 호출이 거의 늘지 않는다. 노는 동안 3초마다 rAF로 fps를 재서 목표(휴대폰 30, 그 밖 45)보다 낮으면 해상도, 그림자, 차 범위 순으로 한 단계씩 내리고 넉넉하면 되돌린다. `?perf=off` 끄기, `?perf=full` 휴대폰도 처음 범위 그대로, 자동 테스트에서는 런타임 조절을 쉰다(`?perf=auto`로 강제). `K.perf.calls()`로 그리기 호출 수.
- `campus-mind.js`: 관악 RPG `npc-mind.js`를 학교 공용으로 줄여 옮긴 것. 걷는 사람(번호와 SCHOOL.id로 이름, 말투, 취미, 고민 고정)이 호감 4단계, 기분, 기억, 대화 기록을 갖는다. 날마다 학교 건물 이름으로 소문 3개(+레벨 5 이상이면 플레이어 소문). 카드 단추: 요즘 어때요, 들은 소문, 직접 말하기, ⚙️ AI 대화 설정. campus-talk.js의 `K.emit("talk", {offer, person})`에 붙는다(부탁 카드는 그대로).
- Claude 대화는 선택: 플레이어가 자기 API 키를 넣는다(localStorage `campus.claudeKey`, 같은 github.io라 다른 학교 판과 공유, 관악판 `gwanak.claudeKey`도 읽음). SDK `vendor/anthropic-sdk.js`(관악판과 같은 번들)는 키가 있을 때 처음 말할 때만 받는다. 기본 모델 claude-opus-5-5, effort low, JSON 스키마 출력, Opus는 `fallbacks:"default"`. 키가 없거나 실패하면 미리 쓴 대답. 저장소 어디에도 키를 넣지 않는다.
- 테스트 `tests/mindtest.js`.

## 캠퍼스 랜드마크
- `campus-landmarks.js` + `SCHOOL.landmarks`: 정문, 시계탑, 석탑, 조형물 등 대표 랜드마크를 실제 OSM 자리에. 자세한 것은 `docs/LANDMARKS.md`.

## 2026-12-09 공용 캐릭터 승차 회귀 수정
강원대의 검증판 41a1fe03에서 승차 관절 회전 누적 방지와 실제 GLB 회귀 검사를 선택 이식. 경국대 기존 남녀 GLB와 Three mixer로 이전 결함(repeat 0 drift 0.5366223274) 재현, 후보 7200 단언 및 JS 3개 구문 통과. 학교별 데이터/저장/멀티 유지. 경국대 자체 PC/mobile QA 및 Pages 결과는 별도 확인 필요.
