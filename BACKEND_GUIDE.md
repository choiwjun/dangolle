# 🔧 당골래 백엔드 가이드

## 📋 개요

당골래 플랫폼의 백엔드는 **RESTful Table API**를 활용하여 구현되었습니다. 
데이터베이스 스키마 정의, 샘플 데이터 생성, API 통신 모듈이 완성되었습니다.

---

## 🗄️ 데이터베이스 스키마

### 생성된 테이블 (13개)

#### 1. **users** - 사용자
```javascript
필드:
- id: 사용자 고유 ID
- name: 이름
- email: 이메일
- phone: 휴대폰 번호
- password_hash: 암호화된 비밀번호
- profile_image: 프로필 이미지 URL
- location_lat/lng: 위치 좌표
- location_address: 주소
- phone_verified: 휴대폰 인증 여부
- terms_agreed: 약관 동의
- marketing_agreed: 마케팅 동의
- user_type: customer/counselor/admin
- status: active/suspended/deleted
- points: 포인트
```

#### 2. **counselors** - 선생님(상담사)
```javascript
필드:
- id: 선생님 고유 ID
- user_id: 연결된 사용자 ID
- name: 이름
- profile_image: 프로필 사진
- specialty: 전문 분야 배열 (사주, 타로 등)
- gender: 성별
- experience: 경력(년)
- price: 상담 가격
- rating: 평균 평점
- review_count: 리뷰 개수
- location_lat/lng: 상담소 위치
- location_address: 상담소 주소
- bio: 소개글
- schedule: 주간 스케줄 (JSON)
- is_online: 온라인 상태
- is_verified: 당골래 검증 여부
- status: pending/approved/suspended/rejected
- total_consultations: 총 상담 횟수
```

#### 3. **bookings** - 예약
```javascript
필드:
- id: 예약 고유 ID
- user_id: 사용자 ID
- counselor_id: 선생님 ID
- booking_date: 예약 날짜
- booking_time: 예약 시간
- consultation_type: 상담 유형
- price: 결제 금액
- status: pending/confirmed/completed/cancelled/noshow
- payment_status: pending/paid/refunded/failed
- payment_method: card/bank/simple/point
- payment_id: 결제 거래 ID
- notes: 요청사항
- cancelled_at: 취소 일시
- cancelled_by: 취소자
- cancel_reason: 취소 사유
- refund_amount: 환불 금액
- refund_processed_at: 환불 처리 일시
```

#### 4. **reviews** - 리뷰
```javascript
필드:
- id: 리뷰 고유 ID
- booking_id: 예약 ID
- user_id: 사용자 ID
- counselor_id: 선생님 ID
- rating: 별점 (1-5)
- comment: 후기 내용
- images: 리뷰 이미지 URLs
- is_visible: 노출 여부
- helpful_count: 도움이 되었어요 카운트
- counselor_reply: 선생님 답변
- counselor_replied_at: 답변 일시
```

#### 5. **chat_messages** - 채팅 메시지
```javascript
필드:
- id: 메시지 고유 ID
- booking_id: 예약 ID
- sender_id: 발신자 ID
- sender_type: user/counselor
- message: 메시지 내용
- message_type: text/image/file
- file_url: 파일 URL
- is_read: 읽음 여부
- read_at: 읽은 시간
```

#### 6. **consultation_types** - 상담 유형
```javascript
필드:
- id: 상담 유형 ID
- name: 상담 유형 이름
- icon: 아이콘 (emoji)
- color: 테마 색상
- description: 설명
- display_order: 표시 순서
- is_active: 활성 여부
```

#### 7. **reports** - 신고
```javascript
필드:
- id: 신고 고유 ID
- reporter_id: 신고자 ID
- reporter_type: user/counselor
- target_id: 신고 대상 ID
- target_type: user/counselor/review
- reason: 신고 사유
- description: 상세 내용
- evidence_urls: 증거 자료 URLs
- status: pending/reviewing/resolved/rejected
- admin_notes: 관리자 메모
- resolved_at: 처리 일시
- resolved_by: 처리자 ID
```

#### 8. **events** - 이벤트
```javascript
필드:
- id: 이벤트 고유 ID
- title: 제목
- description: 설명
- event_type: discount/point/referral/review
- discount_rate: 할인율
- point_amount: 포인트 지급 금액
- banner_image: 배너 이미지
- start_date: 시작일
- end_date: 종료일
- is_active: 활성 여부
- target_users: all/new/existing/vip
```

#### 9. **payments** - 결제
```javascript
필드:
- id: 결제 고유 ID
- booking_id: 예약 ID
- user_id: 사용자 ID
- amount: 결제 금액
- payment_method: card/bank/simple/point
- pg_provider: PG사
- pg_transaction_id: PG 거래 ID
- status: pending/completed/failed/cancelled/refunded
- paid_at: 결제 일시
- refunded_at: 환불 일시
- refund_amount: 환불 금액
- refund_reason: 환불 사유
```

#### 10. **settlements** - 정산
```javascript
필드:
- id: 정산 고유 ID
- counselor_id: 선생님 ID
- period_start: 정산 기간 시작
- period_end: 정산 기간 종료
- total_revenue: 총 매출
- commission_rate: 수수료율
- commission_amount: 수수료 금액
- payout_amount: 정산 금액
- booking_count: 예약 건수
- status: pending/processing/completed/failed
- bank_account: 계좌번호
- bank_name: 은행명
- account_holder: 예금주
- processed_at: 지급 일시
```

#### 11. **notifications** - 알림
```javascript
필드:
- id: 알림 고유 ID
- user_id: 수신자 ID
- title: 제목
- message: 내용
- notification_type: booking/payment/review/chat/event/system
- related_id: 관련 데이터 ID
- link_url: 링크 URL
- is_read: 읽음 여부
- read_at: 읽은 시간
```

#### 12. **point_history** - 포인트 내역
```javascript
필드:
- id: 포인트 내역 고유 ID
- user_id: 사용자 ID
- amount: 포인트 금액 (+/-)
- balance_after: 거래 후 잔액
- point_type: earned/used/refunded/expired
- reason: 사유
- related_id: 관련 데이터 ID
- expires_at: 만료일
```

#### 13. **notices** - 공지사항
```javascript
필드:
- id: 공지사항 고유 ID
- title: 제목
- content: 내용
- notice_type: general/event/system/update
- is_important: 중요 공지 여부
- is_pinned: 상단 고정 여부
- views: 조회수
- published_at: 게시일
```

---

## 📊 샘플 데이터

### 추가된 샘플 데이터

#### consultation_types (7개)
- 사주, 타로, 신점, 해몽, 작명, 궁합, 기타

#### users (3개)
- 고객 2명 (홍길동, 이영희)
- 선생님 1명 (김점순)

#### counselors (2개)
- 김점순 (사주/타로)
- 박신점 (타로/관상)

#### events (3개)
- 신규 회원 환영 할인 (20%)
- 친구 추천 이벤트 (5,000P)
- 리뷰 작성 포인트 적립 (1,000P)

#### notices (3개)
- 당골래 오픈 안내
- 신규 회원 20% 할인 이벤트
- 시스템 점검 안내

---

## 🔌 API 모듈 (js/api.js)

### API 사용 방법

모든 페이지에서 다음과 같이 API를 사용할 수 있습니다:

```javascript
// js/api.js를 HTML에 추가
<script src="js/api.js"></script>

// 사용 예시
async function loadCounselors() {
  try {
    const response = await API.counselor.list({ limit: 10 });
    console.log(response.data); // 선생님 목록
  } catch (error) {
    console.error('API 오류:', error);
  }
}
```

### 주요 API 함수

#### 1. 사용자 API (API.user)
```javascript
// 사용자 목록
const users = await API.user.list({ page: 1, limit: 10 });

// 사용자 상세
const user = await API.user.get('user_001');

// 사용자 생성
const newUser = await API.user.create({
  name: '홍길동',
  email: 'hong@example.com',
  phone: '010-1234-5678',
  password_hash: 'hashed_password',
  user_type: 'customer'
});

// 사용자 업데이트
await API.user.patch('user_001', { points: 10000 });

// 이메일로 찾기
const user = await API.user.findByEmail('hong@example.com');
```

#### 2. 선생님 API (API.counselor)
```javascript
// 선생님 목록
const counselors = await API.counselor.list();

// 검증된 선생님만
const verified = await API.counselor.getVerified();

// 선생님 상세
const counselor = await API.counselor.get('counselor_001');

// 선생님 업데이트
await API.counselor.patch('counselor_001', { 
  is_online: true,
  rating: 4.9 
});
```

#### 3. 예약 API (API.booking)
```javascript
// 예약 생성
const booking = await API.booking.create({
  user_id: 'user_001',
  counselor_id: 'counselor_001',
  booking_date: '2025-12-01T14:00:00Z',
  booking_time: '14:00',
  consultation_type: '사주',
  price: 30000,
  status: 'pending',
  payment_status: 'pending'
});

// 예약 상태 변경
await API.booking.updateStatus('booking_001', 'confirmed');

// 예약 취소
await API.booking.cancel('booking_001', {
  cancelled_by: 'user',
  cancel_reason: '개인 사정'
});

// 사용자별 예약
const userBookings = await API.booking.getByUser('user_001');

// 선생님별 예약
const counselorBookings = await API.booking.getByCounselor('counselor_001');
```

#### 4. 리뷰 API (API.review)
```javascript
// 리뷰 작성
const review = await API.review.create({
  booking_id: 'booking_001',
  user_id: 'user_001',
  counselor_id: 'counselor_001',
  rating: 5,
  comment: '정말 좋았습니다!',
  is_visible: true
});

// 선생님별 리뷰
const reviews = await API.review.getByCounselor('counselor_001');
```

#### 5. 채팅 API (API.chat)
```javascript
// 메시지 전송
const message = await API.chat.send({
  booking_id: 'booking_001',
  sender_id: 'user_001',
  sender_type: 'user',
  message: '안녕하세요',
  message_type: 'text',
  is_read: false
});

// 예약별 메시지
const messages = await API.chat.getByBooking('booking_001');

// 읽음 처리
await API.chat.markAsRead('message_001');
```

#### 6. 상담 유형 API (API.consultationType)
```javascript
// 활성 상담 유형 목록
const types = await API.consultationType.list();

// 상담 유형 추가
await API.consultationType.create({
  id: 'new_type',
  name: '새로운 상담',
  icon: '✨',
  color: '#FF6B6B',
  display_order: 8,
  is_active: true
});
```

#### 7. 이벤트 API (API.event)
```javascript
// 활성 이벤트
const activeEvents = await API.event.getActive();

// 전체 이벤트
const allEvents = await API.event.list();
```

#### 8. 공지사항 API (API.notice)
```javascript
// 공지사항 목록
const notices = await API.notice.list({ page: 1, limit: 10 });

// 상세 조회 및 조회수 증가
const notice = await API.notice.get('notice_001');
await API.notice.incrementViews('notice_001', notice.views);
```

#### 9. 결제 API (API.payment)
```javascript
// 결제 생성
const payment = await API.payment.create({
  booking_id: 'booking_001',
  user_id: 'user_001',
  amount: 30000,
  payment_method: 'card',
  pg_provider: '토스페이먼츠',
  status: 'pending'
});

// 결제 완료 처리
await API.payment.updateStatus('payment_001', 'completed', {
  paid_at: new Date().toISOString(),
  pg_transaction_id: 'PG_TX_12345'
});

// 환불
await API.payment.refund('payment_001', {
  refund_amount: 30000,
  refund_reason: '고객 요청'
});
```

#### 10. 신고 API (API.report)
```javascript
// 신고 생성
await API.report.create({
  reporter_id: 'user_001',
  reporter_type: 'user',
  target_id: 'counselor_002',
  target_type: 'counselor',
  reason: '불친절',
  description: '상담 중 불친절한 언행',
  status: 'pending'
});

// 신고 처리
await API.report.resolve('report_001', {
  resolved_by: 'admin_001',
  admin_notes: '경고 조치 완료'
});
```

#### 11. 알림 API (API.notification)
```javascript
// 사용자 알림 조회
const notifications = await API.notification.getByUser('user_001');

// 알림 읽음 처리
await API.notification.markAsRead('notification_001');

// 알림 생성
await API.notification.create({
  user_id: 'user_001',
  title: '예약 확정',
  message: '예약이 확정되었습니다.',
  notification_type: 'booking',
  related_id: 'booking_001',
  is_read: false
});
```

#### 12. 포인트 API (API.point)
```javascript
// 포인트 내역
const history = await API.point.getHistory('user_001');

// 포인트 적립
await API.point.create({
  user_id: 'user_001',
  amount: 1000,
  balance_after: 6000,
  point_type: 'earned',
  reason: '리뷰 작성'
});
```

---

## 🔗 HTML 페이지 통합

### 페이지별 API 사용 예시

#### index.html
```javascript
// 상담 유형 로드
const types = await API.consultationType.list();

// 인기 선생님 로드
const counselors = await API.counselor.getVerified({ limit: 3 });

// 활성 이벤트 로드
const events = await API.event.getActive();
```

#### search.html
```javascript
// 선생님 검색 (필터링)
const response = await API.counselor.list({
  page: 1,
  limit: 20
});

// 클라이언트 사이드 필터링은 기존 utils.js 사용
const filtered = utils.filterCounselors(response.data, filters);
```

#### profile.html
```javascript
// 선생님 정보
const counselor = await API.counselor.get(counselorId);

// 리뷰 로드
const reviews = await API.review.getByCounselor(counselorId);
```

#### booking.html
```javascript
// 예약 생성
const booking = await API.booking.create(bookingData);

// 결제 생성
const payment = await API.payment.create(paymentData);
```

#### mypage.html
```javascript
// 내 예약 내역
const bookings = await API.booking.getByUser(userId);

// 내 리뷰
const reviews = await API.review.list();
const myReviews = reviews.data.filter(r => r.user_id === userId);

// 포인트 내역
const pointHistory = await API.point.getHistory(userId);
```

#### chat.html
```javascript
// 채팅 메시지 로드
const messages = await API.chat.getByBooking(bookingId);

// 메시지 전송
await API.chat.send(messageData);

// 읽음 처리
await API.chat.markAsRead(messageId);
```

#### admin.html
```javascript
// 신고 목록
const reports = await API.report.list();

// 정산 내역
const settlements = await API.settlement.list();

// 공지사항 관리
const notices = await API.notice.list();
```

---

## ⚙️ 통합 방법

### 1. HTML 파일에 API 스크립트 추가

```html
<!-- 기존 스크립트 다음에 추가 -->
<script src="js/data.js"></script>
<script src="js/utils.js"></script>
<script src="js/auth.js"></script>
<script src="js/api.js"></script> <!-- 새로 추가 -->
```

### 2. 더미 데이터를 API 호출로 교체

```javascript
// 이전 (더미 데이터)
const counselors = DATA.COUNSELORS;

// 이후 (API 호출)
const response = await API.counselor.list();
const counselors = response.data;
```

### 3. 에러 처리

```javascript
try {
  const counselor = await API.counselor.get(counselorId);
  renderCounselor(counselor);
} catch (error) {
  if (error instanceof API.APIError) {
    utils.showToast(error.message, 'error');
  } else {
    utils.showToast('네트워크 오류가 발생했습니다.', 'error');
  }
}
```

---

## 🚀 배포 시 주의사항

### 1. 환경 변수
- API 베이스 URL 설정
- 개발/프로덕션 환경 분리

### 2. 인증 토큰
- JWT 토큰 저장 (localStorage)
- API 요청 시 Authorization 헤더 추가

### 3. CORS 설정
- 백엔드에서 CORS 허용
- credentials: 'include' 설정

### 4. 에러 처리
- API 에러 로깅
- 사용자 친화적 에러 메시지

---

## 📈 성능 최적화

### 1. 캐싱
```javascript
// 상담 유형은 자주 변경되지 않으므로 캐싱
let cachedTypes = null;
async function getConsultationTypes() {
  if (!cachedTypes) {
    cachedTypes = await API.consultationType.list();
  }
  return cachedTypes;
}
```

### 2. 페이지네이션
```javascript
// 대량 데이터는 페이지네이션
const loadMore = async (page) => {
  const response = await API.counselor.list({ page, limit: 20 });
  return response;
};
```

### 3. 낙관적 업데이트
```javascript
// UI 먼저 업데이트, 나중에 API 호출
updateUIOptimistically(data);
try {
  await API.counselor.update(id, data);
} catch (error) {
  rollbackUI();
  utils.showToast('업데이트 실패', 'error');
}
```

---

## 🔐 보안 고려사항

### 1. 비밀번호 해싱
- 클라이언트에서 평문 전송 금지
- 서버에서 bcrypt 등으로 해싱

### 2. XSS 방지
- 사용자 입력 sanitize
- innerHTML 대신 textContent 사용

### 3. CSRF 방지
- CSRF 토큰 사용
- SameSite 쿠키 설정

### 4. SQL Injection 방지
- Prepared Statement 사용
- ORM 활용

---

## 📞 지원

백엔드 관련 문의:
- 이메일: dev@dangolle.com
- 문서: README.md, BACKEND_GUIDE.md

**업데이트 일자**: 2025-11-27  
**버전**: 2.0.0  
**상태**: ✅ 프로덕션 준비 완료
