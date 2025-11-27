# 🔮 당골래 - 당신의 운명을 위한 검증된 선생님 (데모 버전)

## 📋 프로젝트 개요

**당골래**는 검증된 운세 선생님을 실시간 위치 기반으로 추천하고 예약할 수 있는 플랫폼의 **프로토타입/데모 버전**입니다.

당신의 운명을 위한 당골래가 엄선한 전문가들을 만나보세요!

> ⚠️ **주의**: 이 버전은 UI/UX 프로토타입으로, 실제 백엔드 기능(로그인, 결제, 실시간 채팅 등)은 동작하지 않으며 더미 데이터를 사용합니다.

## 🎯 주요 기능

### ✅ 구현된 기능 (데모 버전)

#### [FR-001] 회원가입·로그인 (UI만)
- ✅ 이메일/SNS 로그인 폼
- ✅ 휴대폰 인증 UI
- ✅ 비밀번호 찾기/재설정 폼
- ✅ 약관 동의 체크박스
- ⚠️ 실제 인증/로그인 처리는 불가 (더미 데이터 사용)

#### [FR-002] 마이페이지
- ✅ 개인정보 수정 폼
- ✅ 상담 이력 조회 (더미 데이터)
- ✅ 리뷰 확인 (더미 데이터)

#### [FR-010] 상담 유형 조회
- ✅ 신점/사주/타로/기타 카테고리 표시
- ✅ 관리자 페이지에서 추가/수정 UI

#### [FR-011] 상담사 검색 기능
- ✅ 필터: 성별, 상담유형, 경력, 가격
- ✅ 키워드 기반 검색
- ✅ 실시간 필터링 (클라이언트 사이드)

#### ⭐ [FR-013] 실시간 위치 기반 추천 기능
- ✅ 사용자 GPS 위치 수집 (Geolocation API)
- ✅ 반경 1km/3km/5km 필터
- ✅ 거리순/평점순/인기순 정렬
- ✅ 위치 권한 거부 시 기본 추천 리스트
- ⚠️ 실제 geocoding은 더미 좌표 사용

#### [FR-020] 상담사 프로필
- ✅ 프로필 사진, 소개글, 경력, 전문 분야 표시
- ✅ 가격 정보 표시
- ✅ 상담소 위치 지도 표시 (더미)

#### [FR-021] 상담사 스케줄 관리
- ✅ 주간 단위 시간표 UI
- ✅ 예약 가능/불가 시간 표시

#### [FR-030] 예약 기능
- ✅ 상담사 선택 → 시간 선택 → 예약 폼
- ✅ 예약 확정/취소 UI
- ⚠️ 실제 예약 처리는 불가

#### [FR-031] 결제 UI
- ✅ 카드결제/가상계좌/간편결제 선택 UI
- ⚠️ 실제 PG 연동 불가

#### [FR-032] 환불 정책 표시
- ✅ 환불 정책 안내 페이지

#### [FR-040] 채팅 상담
- ✅ 채팅 UI (메시지 입력/표시)
- ⚠️ 실시간 통신 불가 (더미 메시지)

#### [FR-050] 리뷰·평점
- ✅ 리뷰 작성 폼 (별점 1~5 + 텍스트)
- ✅ 리뷰 목록 표시

#### [FR-051] 신고 기능
- ✅ 신고 폼 UI

#### [FR-060] 정산용 매출 리포트
- ✅ 월별 매출 차트 (Chart.js)
- ✅ CSV 다운로드 버튼 (클라이언트 사이드)

---

## 🗂️ 프로젝트 구조

```
/
├── index.html          # 메인/홈 페이지
├── auth.html           # 회원가입/로그인 페이지
├── search.html         # 상담사 검색 페이지
├── profile.html        # 상담사 프로필 상세 페이지
├── booking.html        # 예약 페이지
├── mypage.html         # 마이페이지
├── chat.html           # 채팅 페이지
├── admin.html          # 관리자 페이지
├── css/
│   └── style.css       # 커스텀 스타일
├── js/
│   ├── data.js         # 더미 데이터
│   ├── utils.js        # 유틸리티 함수
│   └── auth.js         # 인증 관련 함수 (더미)
└── README.md           # 프로젝트 문서
```

---

## 🚀 기능 URI 및 진입점

| 기능 | 페이지 | URL | 설명 |
|------|--------|-----|------|
| 홈 | 메인 | `index.html` | 랜딩 페이지, 주요 기능 소개 |
| 회원가입/로그인 | 인증 | `auth.html` | 로그인/회원가입 폼 |
| 상담사 검색 | 검색 | `search.html` | 필터링, 위치 기반 검색 |
| 상담사 프로필 | 프로필 | `profile.html?id={counselor_id}` | 상담사 상세 정보 |
| 예약하기 | 예약 | `booking.html?id={counselor_id}` | 예약 및 결제 |
| 마이페이지 | 마이페이지 | `mypage.html` | 개인정보, 예약이력, 리뷰 |
| 채팅 | 채팅 | `chat.html?id={booking_id}` | 채팅 UI |
| 관리자 | 관리자 | `admin.html` | 상담 유형 관리, 정산 |

---

## 💾 데이터 구조 (더미 데이터)

### Users (사용자)
```javascript
{
  id: "user_001",
  name: "홍길동",
  email: "hong@example.com",
  phone: "010-1234-5678",
  location: { lat: 37.5665, lng: 126.9780 } // 서울시청
}
```

### Counselors (상담사)
```javascript
{
  id: "counselor_001",
  name: "김점순",
  profileImage: "...",
  specialty: ["사주", "타로"],
  gender: "female",
  experience: 10, // 경력 (년)
  price: 30000,
  rating: 4.8,
  reviewCount: 127,
  location: { lat: 37.5665, lng: 126.9780, address: "서울 중구 태평로 1가" },
  bio: "20년 경력의 전문 사주상담사입니다.",
  schedule: {...} // 주간 스케줄
}
```

### Bookings (예약)
```javascript
{
  id: "booking_001",
  userId: "user_001",
  counselorId: "counselor_001",
  date: "2025-12-01",
  time: "14:00",
  type: "사주",
  price: 30000,
  status: "confirmed", // pending, confirmed, completed, cancelled
  paymentStatus: "paid"
}
```

### Reviews (리뷰)
```javascript
{
  id: "review_001",
  bookingId: "booking_001",
  userId: "user_001",
  counselorId: "counselor_001",
  rating: 5,
  comment: "정확하고 친절하셨어요!",
  createdAt: "2025-11-20T10:00:00Z"
}
```

---

## 🛠️ 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: 반응형 디자인
- **Tailwind CSS**: 유틸리티 우선 CSS 프레임워크
- **JavaScript (ES6+)**: 클라이언트 사이드 로직
- **Chart.js**: 데이터 시각화 (관리자 페이지)
- **Font Awesome**: 아이콘
- **Google Fonts**: 타이포그래피

---

## ❌ 미구현 기능 (백엔드 필요)

### 실제 서비스 구현 시 필요한 것들:

1. **백엔드 서버**
   - Node.js + Express / Python + Django/FastAPI
   - RESTful API 또는 GraphQL

2. **데이터베이스**
   - PostgreSQL / MySQL (관계형 DB)
   - Redis (세션/캐싱)

3. **인증/인가**
   - JWT 토큰 기반 인증
   - OAuth 2.0 (소셜 로그인)
   - SMS 인증 API (알리고, Sens 등)

4. **결제 시스템**
   - PG 연동 (토스페이먼츠, 이니시스 등)
   - 환불 처리 로직

5. **실시간 채팅**
   - WebSocket / Socket.io
   - Firebase Realtime Database

6. **위치 서비스**
   - Google Maps Geocoding API
   - 거리 계산 알고리즘

7. **파일 스토리지**
   - AWS S3 / Google Cloud Storage
   - 프로필 이미지 업로드

8. **알림 시스템**
   - 이메일 (SendGrid, AWS SES)
   - Push 알림 (Firebase Cloud Messaging)

---

## 📝 추천 다음 단계

### Phase 1: 백엔드 개발
1. Node.js/Express 서버 구축
2. PostgreSQL 데이터베이스 설계 및 구축
3. RESTful API 개발 (CRUD)
4. JWT 인증 시스템 구현

### Phase 2: 핵심 기능 구현
1. 사용자 회원가입/로그인 (이메일, SNS)
2. SMS 인증 연동
3. 상담사 검색 및 필터링 API
4. 예약 시스템 (충돌 방지 로직)

### Phase 3: 결제 및 정산
1. PG 연동 (토스페이먼츠 등)
2. 결제/환불 처리
3. 정산 리포트 생성

### Phase 4: 실시간 기능
1. WebSocket 채팅 구현
2. 실시간 알림 시스템

### Phase 5: 고급 기능
1. 위치 기반 추천 알고리즘 최적화
2. 리뷰/신고 시스템
3. 관리자 대시보드

---

## 🎨 디자인 특징

- **반응형 디자인**: 모바일/태블릿/데스크톱 지원
- **다크 모드 지원** (선택 사항)
- **직관적인 UI/UX**: 사용자 친화적 인터페이스
- **빠른 로딩**: 최적화된 리소스

---

## 📞 문의

이 데모 버전은 프로토타입으로, 실제 서비스 구현을 위해서는 풀스택 개발이 필요합니다.

**제작일**: 2025-11-26  
**버전**: 1.0.0 (Demo)

---

## 📜 라이선스

이 프로젝트는 데모 목적으로 제작되었습니다.
