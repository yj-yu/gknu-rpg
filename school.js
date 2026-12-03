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
  }
 ],
 "testBuilding": "대학본관"
};
document.documentElement.style.setProperty("--c1", "#003f87");
document.documentElement.style.setProperty("--c2", "#b38b2d");
