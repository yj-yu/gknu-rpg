/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   start 는 정문을 막 들어선 경동로 쪽 진입로, yaw 는 캠퍼스 안쪽(북동쪽)을 본다. */
window.SCHOOL = {
 "id": "gknu",
 "short": [
  "경국대",
  "GKNU"
 ],
 "full": [
  "국립경국대학교",
  "Gyeongkuk National University"
 ],
 "campus": [
  "안동캠퍼스",
  "Andong campus"
 ],
 "start": [-335, 272],
 "yaw": 2.213,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "캠퍼스 산책러",
   "Campus Stroller"
  ],
  [
   5,
   "지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "서원 마루 단골",
   "Seowon Porch Regular"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "연구실 야행성",
   "Lab Night Owl"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "캠퍼스 안내자",
   "Campus Guide"
  ],
  [
   30,
   "경국대 전설",
   "GKNU Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "중앙도서관 찾아가기",
    "Visit the Central Library"
   ],
   "kind": "library",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "eng",
   "t": [
    "공학관 세 곳(공학1, 2, 3호관) 둘러보기",
    "Tour Engineering Halls 1, 2 and 3"
   ],
   "rx": "^공학[123]호관$",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "sci",
   "t": [
    "자연생명과학관 두 곳과 생활과학관 들르기",
    "Visit both Natural and Life Sciences Halls and the Human Ecology Hall"
   ],
   "rx": "생명과학|생활과학관",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "hum",
   "t": [
    "인문학관, 사범학관, 사회학관 들르기",
    "Visit the Humanities, Education and Social Sciences halls"
   ],
   "rx": "^(인문학관|사범학관|사회학관)$",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "art",
   "t": [
    "미술학관과 음악학관 둘러보기",
    "Tour the Fine Arts and Music halls"
   ],
   "rx": "^(미술학관|음악학관)$",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "food",
   "t": [
    "학생회관과 교직원 식당에서 밥 먹을 곳 찾기",
    "Find lunch at the Student Union and the staff cafeteria"
   ],
   "rx": "^(학생회관|교직원 식당)$",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "club",
   "t": [
    "체육관이나 솔뫼문화관 들르기",
    "Drop by the Gymnasium or Solmoe Culture Hall"
   ],
   "rx": "^(체육관|솔뫼문화관)$",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "dorm",
   "t": [
    "기숙사 세 곳(솔빛관, 솔뫼관, 가람관) 둘러보기",
    "Tour the three dorms: Solbit, Solmoe and Garam"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "museum",
   "t": [
    "박물관과 야외전시실 둘러보기",
    "Visit the museum and its outdoor exhibit"
   ],
   "rx": "^박물관",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "labs",
   "t": [
    "연구동 3곳 들여다보기",
    "Peek into 3 research buildings"
   ],
   "kind": "lab",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "clubs",
   "t": [
    "동아리방과 체육 시설 3곳",
    "3 club rooms and sports spots"
   ],
   "kind": "club",
   "goal": 3,
   "xp": 75
  }
 ],
 "testBuilding": "대학본관"
};
document.documentElement.style.setProperty("--c1", "#003f87");
document.documentElement.style.setProperty("--c2", "#b38b2d");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#00539f",
  "accent": "#ffcf5c"
 },
 "mascot": {
  "kind": "seal",
  "count": 6,
  "name": [
   "경국 댕댕즈",
   "Gyeongi and Kkugi"
  ],
  "about": [
   "국립경국대는 독도 물개 경이와 서당개를 닮은 얼룩 삽살개 꾸기가 대표해요.",
   "Gyeongi, a Dokdo seal, and Kkugi, a spotted Sapsali who looks like a village schoolhouse dog, represent GKNU."
  ],
  "source": "https://news.gknu.ac.kr/news/articleView.html?idxno=1784",
  "cast": [
   {
    "kind": "seal",
    "ground": true,
    "name": [
     "경이",
     "Gyeongi"
    ]
   },
   {
    "kind": "dog",
    "body": "#ece4d6",
    "dark": "#6b5a48",
    "name": [
     "꾸기",
     "Kkugi"
    ]
   }
  ],
  "emoji": "🦭"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [-358, 293.2], "name": ["국립경국대학교 정문", "GKNU Main Gate"], "plate": ["국립경국대학교", "GYEONGKUK NATIONAL UNIVERSITY"], "about": ["안동대학교정문교차로에서 들어오면 오른쪽 잔디밭에 길고 낮은 짙은 회색 이름벽이 있어요. 큰 한글 교명 아래에 영문 교명이 적혀 있어요.", "Coming in from the junction, a long, low dark-grey name wall stands on the lawn to the right, with the Korean name in large letters above the English one."], "w": 10, "parts": [{"t": "box", "s": [15, 1.6, 0.8], "p": [13, 0.8, 2], "c": "#3b3d40"}, {"t": "box", "s": [15.4, 0.15, 1.0], "p": [13, 1.65, 2], "c": "#2c2e31"}, {"t": "plate", "s": [10, 0.75], "p": [13, 1.08, 2.42], "bg": "#3b3d40", "fg": "#f1efe8"}, {"t": "plate", "s": [10, 0.32], "p": [13, 0.45, 2.42], "text": ["GYEONGKUK NATIONAL UNIVERSITY", "GYEONGKUK NATIONAL UNIVERSITY"], "bg": "#3b3d40", "fg": "#d8d4c8"}]},
 {"id": "donginmun", "kind": "gate", "style": "hanok", "at": [-276.6, 339.2], "name": ["동인문", "Donginmun Gate"], "plate": ["東仁門", "DONGINMUN"], "about": ["기와를 얹은 전통 대문 동인문. 안동다운 입구예요.", "Donginmun, a traditional tiled gate. A very Andong kind of entrance."], "w": 26, "mid": 14, "h": 6},
 {"id": "seowon", "kind": "gate", "style": "hanok", "at": [-16.8, -148], "name": ["역동서원", "Yeokdong Seowon"], "plate": ["易東書院", "YEOKDONG SEOWON"], "about": ["고려 말 학자 우탁을 기리는 서원. 캠퍼스 안으로 옮겨 와 지금도 남아 있어요.", "A Confucian academy honoring the late-Goryeo scholar U Tak, relocated onto the campus."], "w": 8, "h": 4, "rot": 0},
 {"id": "mascot", "kind": "animal", "at": [-300, 250]}
];

/* 교내 셔틀(공용 school-routes.js): 정류장 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리]. 실제 교내 순환버스 노선은 공개 자료에서 확인되지 않아 게임용으로 고른 자리 */
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"], loop: "east", stops: [
    ["gate", "정문 쪽", "Main Gate side", null, [-150, 140], 3.5],
    ["hq", "대학본관", "Main Administration Building", "대학본관", null, 3.5],
    ["union", "학생회관", "Student Union", "학생회관", null, 3.5],
    ["eng", "공학1호관", "Engineering Hall 1", "공학1호관", null, 3.5],
    ["dorm", "솔빛관", "Solbit Residence Hall", "솔빛관(BTL기숙사)", null, 3.5],
    ["sci", "자연,생명과학2호관", "Natural and Life Sciences Hall 2", "자연,생명과학2호관", null, 3.5],
    ["hum", "인문학관", "Humanities Hall", "인문학관", null, 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["안동찜닭", "Andong braised chicken", "🍗", 1.16, 150], ["헛제삿밥", "Andong bibimbap with soy sauce", "🥗", 1.14, 160]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 나무위키 안동캠퍼스 문서에 솔뫼관 1989~1995년, 가람관 2003년 완공, 솔빛관은 BTL 기숙사라고 나옴. 강의동 외벽 재료를 적은 공개 자료는 찾지 못해 섞기는 기본값에 가깝게 둠 로드뷰(2026-12-04): 공학관 둘레는 흰 칠 콘크리트 7층에 펀치 창, 남색 칠 세로 띠와 아래층.
window.SCHOOL.facades = { mix: {ribbon:.55, brick:.25, stone:.1, glass:.1}, names: [["기숙사|솔빛관|솔뫼관|가람관", "dorm"], ["^중앙도서관$|^정보통신원$", "glass"], ["^대학본관$|^미술학관$|^생활과학관$", "brick"]], tint: {ribbon:"#f2f3f2"} };

// 2017년 대학 홍보책자 사진 설명을 참고한 근사 외벽 유형. 현재 외관과 정확한 창/출입구 배치는 미검증. 원본 사진/텍스처 미사용.
