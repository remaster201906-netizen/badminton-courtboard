// 코트보드 Pro — Firebase(선택) 연동 설정
// 기본값은 null: 그대로 두면 "내 기기 저장(데모/로컬)" 모드로 동작합니다.
//   · 브라우저 localStorage에 모임 데이터가 저장되고, 같은 기기의 탭끼리 실시간 동기화됩니다.
//   · 다른 사람과 실시간 공유가 필요하면 아래를 채우고 firestore.rules를 함께 배포하세요.
//
// Firebase 콘솔(https://console.firebase.google.com) > 프로젝트 만들기 > 웹 앱 추가 후
// SDK 설정·구성 값을 복사해 붙여넣으세요. (기존 badminton-courtboard 프로젝트 키를 써도 되지만,
// 이 앱은 별도 컬렉션 pro_clubs만 사용하므로 기존 meets 데이터와 섞이지 않습니다.)
//
// 이 값은 브라우저에 공개되는 식별자라 GitHub에 올려도 괜찮아요. 실제 보호는 firestore.rules가 합니다.
window.FIREBASE_CONFIG = null;
// window.FIREBASE_CONFIG = {
//   apiKey: "AIza...",
//   authDomain: "내프로젝트.firebaseapp.com",
//   projectId: "내프로젝트",
//   storageBucket: "내프로젝트.appspot.com",
//   messagingSenderId: "1234567890",
//   appId: "1:1234567890:web:abcdef"
// };
