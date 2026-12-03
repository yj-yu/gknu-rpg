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
