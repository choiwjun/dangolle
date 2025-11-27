// 더미 데이터 - 데모 버전용
// 실제 서비스에서는 백엔드 API에서 가져와야 합니다.

// 상담 유형
const CONSULTATION_TYPES = [
  { id: 'saju', name: '사주', icon: '📅', color: '#FF6B6B' },
  { id: 'tarot', name: '타로', icon: '🃏', color: '#4ECDC4' },
  { id: 'palm', name: '관상', icon: '👁️', color: '#95E1D3' },
  { id: 'dream', name: '해몽', icon: '💭', color: '#F38181' },
  { id: 'name', name: '작명', icon: '✍️', color: '#AA96DA' },
  { id: 'marital', name: '궁합', icon: '💑', color: '#FCBAD3' },
  { id: 'other', name: '기타', icon: '✨', color: '#A8D8EA' }
];

// 사용자 (로그인된 사용자)
const CURRENT_USER = {
  id: 'user_001',
  name: '홍길동',
  email: 'hong@example.com',
  phone: '010-1234-5678',
  location: { lat: 37.5665, lng: 126.9780, address: '서울특별시 중구 태평로1가' }, // 서울시청
  profileImage: 'https://ui-avatars.com/api/?name=홍길동&background=4F46E5&color=fff&size=200',
  createdAt: '2025-01-15T09:00:00Z'
};

// 상담사 더미 데이터
const COUNSELORS = [
  {
    id: 'counselor_001',
    name: '김점순',
    profileImage: 'https://ui-avatars.com/api/?name=김점순&background=FF6B6B&color=fff&size=200',
    specialty: ['사주', '타로'],
    gender: 'female',
    experience: 15,
    price: 30000,
    rating: 4.8,
    reviewCount: 127,
    location: { 
      lat: 37.5665, 
      lng: 126.9780, 
      address: '서울특별시 중구 태평로1가 31' 
    },
    bio: '20년 경력의 전문 사주상담사입니다. 정확한 사주풀이와 친절한 상담으로 많은 분들의 고민을 해결해드리고 있습니다.',
    schedule: {
      monday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
      tuesday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
      wednesday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
      thursday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
      friday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
      saturday: ['10:00', '11:00', '14:00', '15:00'],
      sunday: []
    },
    isOnline: true
  },
  {
    id: 'counselor_002',
    name: '박신점',
    profileImage: 'https://ui-avatars.com/api/?name=박신점&background=4ECDC4&color=fff&size=200',
    specialty: ['타로', '관상'],
    gender: 'female',
    experience: 10,
    price: 25000,
    rating: 4.9,
    reviewCount: 203,
    location: { 
      lat: 37.5560, 
      lng: 126.9723, 
      address: '서울특별시 중구 명동길 14' 
    },
    bio: '타로와 관상을 전문으로 하는 상담사입니다. 여러분의 미래를 밝게 비춰드리겠습니다.',
    schedule: {
      monday: ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
      tuesday: ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
      wednesday: ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
      thursday: ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
      friday: ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
      saturday: ['11:00', '13:00', '14:00', '15:00'],
      sunday: ['14:00', '15:00', '16:00']
    },
    isOnline: false
  },
  {
    id: 'counselor_003',
    name: '이운세',
    profileImage: 'https://ui-avatars.com/api/?name=이운세&background=95E1D3&color=fff&size=200',
    specialty: ['사주', '궁합', '작명'],
    gender: 'male',
    experience: 20,
    price: 50000,
    rating: 4.7,
    reviewCount: 89,
    location: { 
      lat: 37.5797, 
      lng: 126.9770, 
      address: '서울특별시 종로구 인사동길 12' 
    },
    bio: '30년 가까이 사주명리학을 연구해온 전문가입니다. 정통 사주풀이를 원하시는 분들께 추천드립니다.',
    schedule: {
      monday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      tuesday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      wednesday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      thursday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      friday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      saturday: [],
      sunday: []
    },
    isOnline: true
  },
  {
    id: 'counselor_004',
    name: '최타로',
    profileImage: 'https://ui-avatars.com/api/?name=최타로&background=F38181&color=fff&size=200',
    specialty: ['타로', '해몽'],
    gender: 'female',
    experience: 8,
    price: 20000,
    rating: 4.6,
    reviewCount: 156,
    location: { 
      lat: 37.5172, 
      lng: 127.0473, 
      address: '서울특별시 강남구 테헤란로 123' 
    },
    bio: '타로와 해몽 전문 상담사입니다. 고민 상담과 심리 상담도 함께 진행합니다.',
    schedule: {
      monday: ['11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
      tuesday: ['11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
      wednesday: ['11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
      thursday: ['11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
      friday: ['11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
      saturday: ['13:00', '14:00', '15:00', '16:00'],
      sunday: ['13:00', '14:00', '15:00', '16:00']
    },
    isOnline: true
  },
  {
    id: 'counselor_005',
    name: '정해몽',
    profileImage: 'https://ui-avatars.com/api/?name=정해몽&background=AA96DA&color=fff&size=200',
    specialty: ['해몽', '관상'],
    gender: 'male',
    experience: 12,
    price: 35000,
    rating: 4.5,
    reviewCount: 72,
    location: { 
      lat: 37.5133, 
      lng: 127.1028, 
      address: '서울특별시 송파구 올림픽로 300' 
    },
    bio: '해몽과 관상을 통해 여러분의 운세를 분석해드립니다.',
    schedule: {
      monday: ['09:00', '10:00', '11:00', '15:00', '16:00', '17:00'],
      tuesday: ['09:00', '10:00', '11:00', '15:00', '16:00', '17:00'],
      wednesday: ['09:00', '10:00', '11:00', '15:00', '16:00', '17:00'],
      thursday: ['09:00', '10:00', '11:00', '15:00', '16:00', '17:00'],
      friday: ['09:00', '10:00', '11:00', '15:00', '16:00', '17:00'],
      saturday: ['10:00', '11:00', '15:00', '16:00'],
      sunday: []
    },
    isOnline: false
  },
  {
    id: 'counselor_006',
    name: '강궁합',
    profileImage: 'https://ui-avatars.com/api/?name=강궁합&background=FCBAD3&color=fff&size=200',
    specialty: ['궁합', '사주', '작명'],
    gender: 'female',
    experience: 18,
    price: 40000,
    rating: 4.9,
    reviewCount: 241,
    location: { 
      lat: 37.4979, 
      lng: 127.0276, 
      address: '서울특별시 서초구 서초대로 396' 
    },
    bio: '결혼, 연애 궁합 전문 상담사입니다. 행복한 인연을 만들어드립니다.',
    schedule: {
      monday: ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00'],
      tuesday: ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00'],
      wednesday: ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00'],
      thursday: ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00'],
      friday: ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00'],
      saturday: ['10:00', '11:00', '14:00', '15:00'],
      sunday: ['14:00', '15:00']
    },
    isOnline: true
  }
];

// 예약 데이터
const BOOKINGS = [
  {
    id: 'booking_001',
    userId: 'user_001',
    counselorId: 'counselor_001',
    counselorName: '김점순',
    date: '2025-11-20',
    time: '14:00',
    type: '사주',
    price: 30000,
    status: 'completed',
    paymentStatus: 'paid',
    createdAt: '2025-11-15T10:00:00Z'
  },
  {
    id: 'booking_002',
    userId: 'user_001',
    counselorId: 'counselor_002',
    counselorName: '박신점',
    date: '2025-11-25',
    time: '15:00',
    type: '타로',
    price: 25000,
    status: 'confirmed',
    paymentStatus: 'paid',
    createdAt: '2025-11-20T14:30:00Z'
  },
  {
    id: 'booking_003',
    userId: 'user_001',
    counselorId: 'counselor_003',
    counselorName: '이운세',
    date: '2025-12-05',
    time: '10:00',
    type: '궁합',
    price: 50000,
    status: 'pending',
    paymentStatus: 'paid',
    createdAt: '2025-11-26T09:00:00Z'
  }
];

// 리뷰 데이터
const REVIEWS = [
  {
    id: 'review_001',
    bookingId: 'booking_001',
    userId: 'user_001',
    userName: '홍길동',
    counselorId: 'counselor_001',
    rating: 5,
    comment: '정말 정확하게 봐주시고 친절하셨어요! 궁금했던 부분을 시원하게 답변해주셨습니다.',
    createdAt: '2025-11-21T10:00:00Z'
  },
  {
    id: 'review_002',
    bookingId: 'booking_002',
    userId: 'user_002',
    userName: '이영희',
    counselorId: 'counselor_001',
    rating: 5,
    comment: '경력이 느껴지는 상담이었습니다. 다음에도 또 찾아뵙고 싶어요.',
    createdAt: '2025-11-18T15:30:00Z'
  },
  {
    id: 'review_003',
    bookingId: 'booking_003',
    userId: 'user_003',
    userName: '김철수',
    counselorId: 'counselor_002',
    rating: 4,
    comment: '타로 해석이 자세했고 좋았어요. 다만 조금 더 빨리 봐주시면 좋을 것 같아요.',
    createdAt: '2025-11-19T11:20:00Z'
  },
  {
    id: 'review_004',
    bookingId: 'booking_004',
    userId: 'user_004',
    userName: '박민수',
    counselorId: 'counselor_002',
    rating: 5,
    comment: '너무 잘 맞춰주셔서 놀랐습니다. 추천합니다!',
    createdAt: '2025-11-22T16:45:00Z'
  }
];

// 채팅 메시지 더미 데이터
const CHAT_MESSAGES = [
  {
    id: 'msg_001',
    bookingId: 'booking_002',
    senderId: 'user_001',
    senderName: '홍길동',
    message: '안녕하세요, 오늘 상담 잘 부탁드립니다.',
    timestamp: '2025-11-25T14:55:00Z',
    isRead: true
  },
  {
    id: 'msg_002',
    bookingId: 'booking_002',
    senderId: 'counselor_002',
    senderName: '박신점',
    message: '네 안녕하세요! 곧 시작하겠습니다. 준비되셨나요?',
    timestamp: '2025-11-25T14:56:00Z',
    isRead: true
  },
  {
    id: 'msg_003',
    bookingId: 'booking_002',
    senderId: 'user_001',
    senderName: '홍길동',
    message: '네 준비됐습니다!',
    timestamp: '2025-11-25T14:57:00Z',
    isRead: true
  }
];

// 정산 데이터 (관리자용)
const SETTLEMENT_DATA = [
  {
    month: '2025-01',
    totalRevenue: 12500000,
    commission: 1250000,
    counselorPayout: 11250000,
    bookingCount: 425
  },
  {
    month: '2025-02',
    totalRevenue: 13200000,
    commission: 1320000,
    counselorPayout: 11880000,
    bookingCount: 448
  },
  {
    month: '2025-03',
    totalRevenue: 14800000,
    commission: 1480000,
    counselorPayout: 13320000,
    bookingCount: 502
  },
  {
    month: '2025-04',
    totalRevenue: 13900000,
    commission: 1390000,
    counselorPayout: 12510000,
    bookingCount: 471
  },
  {
    month: '2025-05',
    totalRevenue: 15600000,
    commission: 1560000,
    counselorPayout: 14040000,
    bookingCount: 528
  },
  {
    month: '2025-06',
    totalRevenue: 16200000,
    commission: 1620000,
    counselorPayout: 14580000,
    bookingCount: 549
  }
];

// 신고 데이터
const REPORTS = [
  {
    id: 'report_001',
    reporterId: 'user_001',
    reporterName: '홍길동',
    targetType: 'counselor',
    targetId: 'counselor_005',
    targetName: '정해몽',
    reason: '불친절한 응대',
    description: '상담 중 불친절한 언행이 있었습니다.',
    status: 'pending',
    createdAt: '2025-11-24T10:30:00Z'
  },
  {
    id: 'report_002',
    reporterId: 'counselor_001',
    reporterName: '김점순',
    targetType: 'user',
    targetId: 'user_005',
    targetName: '최악질',
    reason: '노쇼',
    description: '예약 시간에 나타나지 않고 연락도 되지 않습니다.',
    status: 'resolved',
    createdAt: '2025-11-20T16:00:00Z'
  }
];

// Export (브라우저 환경)
if (typeof window !== 'undefined') {
  window.DATA = {
    CONSULTATION_TYPES,
    CURRENT_USER,
    COUNSELORS,
    BOOKINGS,
    REVIEWS,
    CHAT_MESSAGES,
    SETTLEMENT_DATA,
    REPORTS
  };
}
