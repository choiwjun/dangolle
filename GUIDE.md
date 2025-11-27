# 🔮 운세 상담 플랫폼 - 사용 가이드

## 📋 목차
1. [프로젝트 개요](#프로젝트-개요)
2. [페이지 구조](#페이지-구조)
3. [주요 기능](#주요-기능)
4. [데모 사용법](#데모-사용법)
5. [기술 스택](#기술-스택)
6. [파일 구조](#파일-구조)

---

## 프로젝트 개요

이 프로젝트는 **실시간 위치 기반 운세 상담 플랫폼**의 데모 버전입니다.
사용자는 GPS 위치를 기반으로 주변 상담사를 찾고, 온라인으로 예약할 수 있습니다.

### ⚠️ 주의사항
- **데모 버전**: 실제 백엔드 없이 프론트엔드만 구현되었습니다
- **더미 데이터**: 모든 데이터는 `js/data.js`에 하드코딩되어 있습니다
- **실제 기능 미지원**: 로그인, 결제, 채팅, SMS 인증 등은 실제로 동작하지 않습니다

---

## 페이지 구조

### 1. **index.html** - 메인/홈 페이지
- 랜딩 페이지
- 서비스 소개
- 인기 상담사 목록
- 상담 유형 소개
- 이용 방법 안내

**주요 기능:**
- 상담 유형별 필터링
- 위치 기반 상담사 검색 버튼
- 반응형 네비게이션

### 2. **auth.html** - 회원가입/로그인
- 이메일 로그인 폼
- 회원가입 폼
- SNS 로그인 버튼 (데모)
- SMS 인증 UI (데모)
- 비밀번호 찾기 폼
- 약관 동의 체크박스

**데모 동작:**
- 어떤 이메일/비밀번호를 입력해도 로그인 가능
- SMS 인증번호: `123456` 입력

### 3. **search.html** - 상담사 검색
- 상담사 필터링 (유형, 성별, 경력, 가격)
- 위치 기반 거리 필터 (1km/3km/5km/10km)
- 키워드 검색
- 정렬 (평점순, 리뷰순, 거리순, 가격순)
- 상담사 카드 목록

**주요 기능:**
- GPS 위치 요청
- 실시간 필터링 (클라이언트 사이드)
- 거리 계산 (Haversine formula)

### 4. **profile.html** - 상담사 프로필
- 상담사 상세 정보
- 평점 및 리뷰
- 전문 분야
- 상담소 위치
- 예약 가능 시간표
- 예약하기 버튼

**URL 파라미터:**
- `?id=counselor_001` - 상담사 ID

### 5. **booking.html** - 예약하기
- 상담사 정보 확인
- 날짜 선택 (캘린더)
- 시간 선택 (상담사 스케줄 기반)
- 상담 유형 선택
- 요청사항 입력
- 결제 수단 선택 (카드/계좌/간편결제)
- 예약 요약

**데모 동작:**
- 날짜 선택 시 해당 요일의 예약 가능 시간 표시
- 예약 완료 시 마이페이지로 이동

### 6. **mypage.html** - 마이페이지
- 개인정보 수정
- 예약 이력 조회
- 내 리뷰 목록
- 로그아웃

**탭 구조:**
- 개인정보 탭
- 예약 이력 탭
- 내 리뷰 탭

### 7. **chat.html** - 채팅 상담
- 실시간 채팅 UI
- 메시지 입력
- 자동 응답 (데모)

**데모 동작:**
- 메시지 전송 시 자동 응답 (3초 후)
- 실제 WebSocket 연결 없음

### 8. **admin.html** - 관리자 페이지
- 통계 대시보드
- 월별 매출 차트 (Chart.js)
- 신고 관리
- 상담 유형 관리
- 정산 리포트 CSV 다운로드

**주요 기능:**
- Chart.js 기반 매출 차트
- CSV 다운로드 (클라이언트 사이드)

---

## 주요 기능

### ✅ 구현된 기능

#### 1. 위치 기반 추천
```javascript
// GPS 위치 가져오기
const location = await utils.requestLocationPermission();

// 거리 계산
const distance = utils.calculateDistance(
  userLat, userLng, 
  counselorLat, counselorLng
);
```

#### 2. 필터링 & 정렬
```javascript
// 필터 적용
const filtered = utils.filterCounselors(counselors, filters);

// 정렬
const sorted = utils.sortCounselors(filtered, 'rating', userLocation);
```

#### 3. 더미 인증
```javascript
// 로그인 (어떤 값이든 허용)
await auth.login(email, password);

// 회원가입
await auth.register(userData);

// 로그인 체크
if (auth.isLoggedIn()) {
  // 로그인된 상태
}
```

#### 4. 로컬 스토리지 관리
```javascript
// 데이터 저장
utils.storage.set('key', value);

// 데이터 가져오기
const data = utils.storage.get('key');
```

### ❌ 미구현 기능 (백엔드 필요)

- 실제 사용자 인증
- 실제 결제 처리
- 실시간 채팅 (WebSocket)
- SMS 인증
- 파일 업로드
- 데이터베이스 연동

---

## 데모 사용법

### 1단계: 메인 페이지 탐색
1. `index.html`을 브라우저에서 엽니다
2. 상담 유형을 클릭하거나 "지금 상담사 찾기" 버튼 클릭
3. "내 주변 상담사 보기" 클릭 시 위치 권한 요청

### 2단계: 회원가입/로그인
1. 우측 상단 "로그인" 클릭
2. 아무 이메일/비밀번호 입력 (예: `test@test.com` / `12345678`)
3. 로그인 버튼 클릭
4. 또는 "회원가입" 탭에서 회원가입 진행
   - SMS 인증번호: `123456` 입력

### 3단계: 상담사 검색
1. 상단 메뉴에서 "상담사 찾기" 클릭
2. 좌측 필터에서 조건 설정
   - 키워드 검색
   - 상담 유형, 성별, 경력, 가격 선택
   - "현재 위치 사용" 클릭 시 GPS 기반 필터링
3. 우측 상담사 목록에서 "프로필 보기" 클릭

### 4단계: 예약하기
1. 상담사 프로필에서 "예약하기" 버튼 클릭
2. 날짜 선택 (오늘 이후 날짜)
3. 표시된 시간 중 하나 선택
4. 상담 유형 선택
5. 결제 수단 선택
6. "예약하기" 버튼 클릭

### 5단계: 마이페이지
1. 우측 상단 프로필 아이콘 클릭
2. 예약 이력 확인
3. 완료된 예약의 "채팅 보기" 또는 "리뷰 작성" 클릭

### 6단계: 관리자 페이지
1. `admin.html`을 직접 엽니다
2. 매출 차트 확인
3. "CSV 다운로드" 버튼으로 정산 데이터 다운로드
4. 신고 관리 및 상담 유형 추가/수정

---

## 기술 스택

### 프론트엔드
- **HTML5**: 시맨틱 마크업
- **Tailwind CSS**: 유틸리티 우선 CSS 프레임워크
- **JavaScript (ES6+)**: 클라이언트 사이드 로직
- **Chart.js**: 데이터 시각화 (관리자 페이지)
- **Font Awesome**: 아이콘
- **Google Fonts**: 타이포그래피 (Noto Sans KR)

### 라이브러리 (CDN)
```html
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- Font Awesome -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">

<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700&display=swap" rel="stylesheet">

<!-- Chart.js (admin.html만) -->
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
```

---

## 파일 구조

```
/
├── index.html              # 메인 페이지
├── auth.html               # 로그인/회원가입
├── search.html             # 상담사 검색
├── profile.html            # 상담사 프로필
├── booking.html            # 예약하기
├── mypage.html             # 마이페이지
├── chat.html               # 채팅
├── admin.html              # 관리자
├── README.md               # 프로젝트 문서
├── GUIDE.md                # 사용 가이드 (이 파일)
├── css/
│   └── style.css           # 커스텀 스타일
└── js/
    ├── data.js             # 더미 데이터
    ├── utils.js            # 유틸리티 함수
    └── auth.js             # 인증 관련 함수
```

### 주요 파일 설명

#### `js/data.js`
- 상담 유형 데이터
- 현재 사용자 데이터
- 상담사 목록 (6명)
- 예약 데이터
- 리뷰 데이터
- 채팅 메시지
- 정산 데이터
- 신고 데이터

#### `js/utils.js`
- 로컬 스토리지 관리
- 날짜/시간 포맷팅
- 가격 포맷팅
- 거리 계산 (Haversine)
- 별점 HTML 생성
- 토스트 알림
- 모달 관리
- CSV 다운로드
- 위치 권한 요청
- 상담사 필터링/정렬

#### `js/auth.js`
- 로그인/로그아웃
- 회원가입
- 로그인 체크
- SMS 인증 (데모)
- 비밀번호 재설정 (데모)
- SNS 로그인 (데모)

---

## 브라우저 호환성

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### 필요한 기능
- JavaScript ES6+
- Geolocation API
- LocalStorage
- Fetch API
- CSS Grid & Flexbox

---

## 개발 가이드

### 더미 데이터 수정
`js/data.js` 파일에서 다음을 수정할 수 있습니다:
- 상담사 추가/수정
- 예약 데이터
- 리뷰 데이터
- 상담 유형

### 스타일 커스터마이징
1. **Tailwind CSS 클래스 사용** (권장)
2. `css/style.css`에서 커스텀 CSS 추가

### 페이지 추가
1. 새 HTML 파일 생성
2. 다음 스크립트 포함:
```html
<script src="js/data.js"></script>
<script src="js/utils.js"></script>
<script src="js/auth.js"></script>
```

---

## 배포 방법

### 정적 호스팅
이 프로젝트는 정적 사이트이므로 다음 서비스에 배포 가능:
- **Netlify** (추천)
- **Vercel**
- **GitHub Pages**
- **Cloudflare Pages**

### 배포 단계
1. 프로젝트 폴더를 Git 저장소에 업로드
2. 호스팅 서비스에 연결
3. 자동 배포 설정
4. 커스텀 도메인 연결 (선택)

---

## 문제 해결

### Q: 위치 정보가 작동하지 않아요
A: 브라우저에서 위치 권한을 허용해야 합니다. HTTPS에서만 Geolocation API가 작동합니다.

### Q: 로그인이 안돼요
A: 데모 버전에서는 어떤 이메일/비밀번호든 로그인 가능합니다. 로컬 스토리지를 확인하세요.

### Q: 결제가 진행되지 않아요
A: 데모 버전에서는 실제 결제가 진행되지 않습니다. PG 연동이 필요합니다.

### Q: 채팅 메시지가 전송되지 않아요
A: 실제 WebSocket 서버가 없어 메시지는 로컬에만 표시됩니다. 3초 후 자동 응답이 표시됩니다.

---

## 실제 서비스 구현을 위한 다음 단계

1. **백엔드 개발**
   - Node.js + Express 또는 Python + Django
   - PostgreSQL 데이터베이스
   - RESTful API 구축

2. **인증 시스템**
   - JWT 토큰 기반 인증
   - OAuth 2.0 (소셜 로그인)
   - SMS 인증 API 연동

3. **결제 시스템**
   - PG 연동 (토스페이먼츠, 이니시스 등)
   - 결제 로직 구현

4. **실시간 기능**
   - WebSocket / Socket.io
   - 실시간 채팅 구현

5. **인프라**
   - AWS / GCP / Azure
   - Docker 컨테이너화
   - CI/CD 파이프라인

---

## 라이선스
이 프로젝트는 데모 목적으로 제작되었습니다.

---

## 연락처
문의사항이 있으시면 README.md를 참고해주세요.

**제작일**: 2025-11-26  
**버전**: 1.0.0 (Demo)
