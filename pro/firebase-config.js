// 코트보드 Pro — Firebase(선택) 연동 설정
// 기존 badminton-courtboard 프로젝트를 그대로 쓰되, 완전히 분리된 새 컬렉션 pro_clubs/{모임ID}만 사용합니다.
// (기존 v1 rooms·v2 meets·profiles 컬렉션은 읽지도 쓰지도 않습니다.)
//
// 동작 순서 (앱이 자동 선택):
//   1) Firestore pro_clubs 읽기/쓰기가 허용돼 있으면 → Firestore 실시간 동기화
//      ※ 지금 firestore.rules에는 pro_clubs 규칙이 아직 배포되지 않아 permission-denied가 나며,
//        이 경우 앱은 자동으로 2)로 넘어갑니다.
//   2) 공개 MQTT 릴레이(wss://public.cloud.shiftr.io, 토픽 cbpro/v1/...) → 기기 간 실시간 동기화 + 알람
//   3) 네트워크가 막힌 환경(미니앱 등) → 이 기기 저장(localStorage)
//
// Firestore로 전환하려면: 이 저장소 루트의 firestore.rules(pro_clubs 규칙 포함·기존 규칙 그대로 유지)를
// Firebase 콘솔 > Firestore > 규칙에 붙여넣고 [게시] (또는 firebase deploy --only firestore:rules).
// 이 값은 브라우저에 공개되는 식별자라 GitHub에 올려도 괜찮아요. 실제 보호는 firestore.rules가 합니다.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCgqbl4lBuAt4HZmPjC4wYhZu4DZ2_nddU",
  authDomain: "badminton-courtboard.firebaseapp.com",
  projectId: "badminton-courtboard",
  storageBucket: "badminton-courtboard.firebasestorage.app",
  messagingSenderId: "714673214884",
  appId: "1:714673214884:web:92107ee500836dbd34dd31"
};
