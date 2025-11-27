// API 통신 모듈 - RESTful Table API 연동

/**
 * API 베이스 설정
 */
const API_CONFIG = {
  baseURL: 'tables/', // RESTful Table API 경로
  defaultLimit: 100,
  defaultPage: 1
};

/**
 * API 에러 핸들러
 */
class APIError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'APIError';
    this.status = status;
    this.data = data;
  }
}

/**
 * API 요청 헬퍼
 */
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_CONFIG.baseURL}${endpoint}`;
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  try {
    const response = await fetch(url, { ...defaultOptions, ...options });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new APIError(
        errorData.message || 'API 요청 실패',
        response.status,
        errorData
      );
    }

    // DELETE 요청은 204 No Content 반환
    if (response.status === 204) {
      return { success: true };
    }

    return await response.json();
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new APIError('네트워크 오류가 발생했습니다.', 0, { originalError: error });
  }
};

/**
 * 사용자 API
 */
const userAPI = {
  // 사용자 목록 조회
  list: async (params = {}) => {
    const queryParams = new URLSearchParams({
      page: params.page || API_CONFIG.defaultPage,
      limit: params.limit || API_CONFIG.defaultLimit,
      ...params
    });
    return await apiRequest(`users?${queryParams}`);
  },

  // 사용자 상세 조회
  get: async (userId) => {
    return await apiRequest(`users/${userId}`);
  },

  // 사용자 생성
  create: async (userData) => {
    return await apiRequest('users', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  },

  // 사용자 전체 업데이트
  update: async (userId, userData) => {
    return await apiRequest(`users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData)
    });
  },

  // 사용자 부분 업데이트
  patch: async (userId, partialData) => {
    return await apiRequest(`users/${userId}`, {
      method: 'PATCH',
      body: JSON.stringify(partialData)
    });
  },

  // 사용자 삭제
  delete: async (userId) => {
    return await apiRequest(`users/${userId}`, {
      method: 'DELETE'
    });
  },

  // 이메일로 사용자 찾기
  findByEmail: async (email) => {
    const response = await apiRequest(`users?search=${encodeURIComponent(email)}`);
    return response.data.find(user => user.email === email);
  }
};

/**
 * 선생님(상담사) API
 */
const counselorAPI = {
  // 선생님 목록 조회
  list: async (params = {}) => {
    const queryParams = new URLSearchParams({
      page: params.page || API_CONFIG.defaultPage,
      limit: params.limit || API_CONFIG.defaultLimit,
      ...params
    });
    return await apiRequest(`counselors?${queryParams}`);
  },

  // 선생님 상세 조회
  get: async (counselorId) => {
    return await apiRequest(`counselors/${counselorId}`);
  },

  // 선생님 생성
  create: async (counselorData) => {
    return await apiRequest('counselors', {
      method: 'POST',
      body: JSON.stringify(counselorData)
    });
  },

  // 선생님 업데이트
  update: async (counselorId, counselorData) => {
    return await apiRequest(`counselors/${counselorId}`, {
      method: 'PUT',
      body: JSON.stringify(counselorData)
    });
  },

  // 선생님 부분 업데이트
  patch: async (counselorId, partialData) => {
    return await apiRequest(`counselors/${counselorId}`, {
      method: 'PATCH',
      body: JSON.stringify(partialData)
    });
  },

  // 선생님 삭제
  delete: async (counselorId) => {
    return await apiRequest(`counselors/${counselorId}`, {
      method: 'DELETE'
    });
  },

  // 검증된 선생님만 조회
  getVerified: async (params = {}) => {
    const response = await counselorAPI.list(params);
    return {
      ...response,
      data: response.data.filter(c => c.is_verified === true && c.status === 'approved')
    };
  }
};

/**
 * 예약 API
 */
const bookingAPI = {
  // 예약 목록 조회
  list: async (params = {}) => {
    const queryParams = new URLSearchParams({
      page: params.page || API_CONFIG.defaultPage,
      limit: params.limit || API_CONFIG.defaultLimit,
      ...params
    });
    return await apiRequest(`bookings?${queryParams}`);
  },

  // 예약 상세 조회
  get: async (bookingId) => {
    return await apiRequest(`bookings/${bookingId}`);
  },

  // 예약 생성
  create: async (bookingData) => {
    return await apiRequest('bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData)
    });
  },

  // 예약 업데이트
  update: async (bookingId, bookingData) => {
    return await apiRequest(`bookings/${bookingId}`, {
      method: 'PUT',
      body: JSON.stringify(bookingData)
    });
  },

  // 예약 상태 변경
  updateStatus: async (bookingId, status) => {
    return await apiRequest(`bookings/${bookingId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
  },

  // 예약 취소
  cancel: async (bookingId, cancelData) => {
    return await apiRequest(`bookings/${bookingId}`, {
      method: 'PATCH',
      body: JSON.stringify({
        status: 'cancelled',
        cancelled_at: new Date().toISOString(),
        ...cancelData
      })
    });
  },

  // 사용자별 예약 조회
  getByUser: async (userId, params = {}) => {
    const response = await bookingAPI.list(params);
    return {
      ...response,
      data: response.data.filter(b => b.user_id === userId)
    };
  },

  // 선생님별 예약 조회
  getByCounselor: async (counselorId, params = {}) => {
    const response = await bookingAPI.list(params);
    return {
      ...response,
      data: response.data.filter(b => b.counselor_id === counselorId)
    };
  }
};

/**
 * 리뷰 API
 */
const reviewAPI = {
  // 리뷰 목록 조회
  list: async (params = {}) => {
    const queryParams = new URLSearchParams({
      page: params.page || API_CONFIG.defaultPage,
      limit: params.limit || API_CONFIG.defaultLimit,
      ...params
    });
    return await apiRequest(`reviews?${queryParams}`);
  },

  // 리뷰 상세 조회
  get: async (reviewId) => {
    return await apiRequest(`reviews/${reviewId}`);
  },

  // 리뷰 생성
  create: async (reviewData) => {
    return await apiRequest('reviews', {
      method: 'POST',
      body: JSON.stringify(reviewData)
    });
  },

  // 리뷰 업데이트
  update: async (reviewId, reviewData) => {
    return await apiRequest(`reviews/${reviewId}`, {
      method: 'PUT',
      body: JSON.stringify(reviewData)
    });
  },

  // 리뷰 삭제
  delete: async (reviewId) => {
    return await apiRequest(`reviews/${reviewId}`, {
      method: 'DELETE'
    });
  },

  // 선생님별 리뷰 조회
  getByCounselor: async (counselorId, params = {}) => {
    const response = await reviewAPI.list(params);
    return {
      ...response,
      data: response.data.filter(r => r.counselor_id === counselorId && r.is_visible === true)
    };
  }
};

/**
 * 채팅 메시지 API
 */
const chatAPI = {
  // 메시지 목록 조회
  list: async (params = {}) => {
    const queryParams = new URLSearchParams({
      page: params.page || API_CONFIG.defaultPage,
      limit: params.limit || API_CONFIG.defaultLimit,
      ...params
    });
    return await apiRequest(`chat_messages?${queryParams}`);
  },

  // 메시지 전송
  send: async (messageData) => {
    return await apiRequest('chat_messages', {
      method: 'POST',
      body: JSON.stringify(messageData)
    });
  },

  // 메시지 읽음 처리
  markAsRead: async (messageId) => {
    return await apiRequest(`chat_messages/${messageId}`, {
      method: 'PATCH',
      body: JSON.stringify({
        is_read: true,
        read_at: new Date().toISOString()
      })
    });
  },

  // 예약별 메시지 조회
  getByBooking: async (bookingId, params = {}) => {
    const response = await chatAPI.list(params);
    return {
      ...response,
      data: response.data.filter(m => m.booking_id === bookingId)
    };
  }
};

/**
 * 상담 유형 API
 */
const consultationTypeAPI = {
  // 전체 조회
  list: async () => {
    const response = await apiRequest('consultation_types?limit=100');
    return response.data.filter(t => t.is_active === true).sort((a, b) => a.display_order - b.display_order);
  },

  // 생성
  create: async (typeData) => {
    return await apiRequest('consultation_types', {
      method: 'POST',
      body: JSON.stringify(typeData)
    });
  },

  // 업데이트
  update: async (typeId, typeData) => {
    return await apiRequest(`consultation_types/${typeId}`, {
      method: 'PUT',
      body: JSON.stringify(typeData)
    });
  },

  // 삭제
  delete: async (typeId) => {
    return await apiRequest(`consultation_types/${typeId}`, {
      method: 'DELETE'
    });
  }
};

/**
 * 이벤트 API
 */
const eventAPI = {
  // 활성 이벤트 조회
  getActive: async () => {
    const response = await apiRequest('events?limit=100');
    const now = new Date();
    return response.data.filter(e => {
      if (!e.is_active) return false;
      const startDate = new Date(e.start_date);
      const endDate = new Date(e.end_date);
      return now >= startDate && now <= endDate;
    });
  },

  // 전체 조회
  list: async (params = {}) => {
    const queryParams = new URLSearchParams({
      page: params.page || API_CONFIG.defaultPage,
      limit: params.limit || API_CONFIG.defaultLimit,
      ...params
    });
    return await apiRequest(`events?${queryParams}`);
  },

  // 생성
  create: async (eventData) => {
    return await apiRequest('events', {
      method: 'POST',
      body: JSON.stringify(eventData)
    });
  },

  // 업데이트
  update: async (eventId, eventData) => {
    return await apiRequest(`events/${eventId}`, {
      method: 'PUT',
      body: JSON.stringify(eventData)
    });
  }
};

/**
 * 공지사항 API
 */
const noticeAPI = {
  // 공지사항 목록
  list: async (params = {}) => {
    const queryParams = new URLSearchParams({
      page: params.page || API_CONFIG.defaultPage,
      limit: params.limit || API_CONFIG.defaultLimit,
      sort: '-is_pinned,-published_at', // 고정글 우선, 최신순
      ...params
    });
    return await apiRequest(`notices?${queryParams}`);
  },

  // 상세 조회
  get: async (noticeId) => {
    return await apiRequest(`notices/${noticeId}`);
  },

  // 조회수 증가
  incrementViews: async (noticeId, currentViews) => {
    return await apiRequest(`notices/${noticeId}`, {
      method: 'PATCH',
      body: JSON.stringify({
        views: currentViews + 1
      })
    });
  }
};

/**
 * 결제 API
 */
const paymentAPI = {
  // 결제 생성
  create: async (paymentData) => {
    return await apiRequest('payments', {
      method: 'POST',
      body: JSON.stringify(paymentData)
    });
  },

  // 결제 상태 업데이트
  updateStatus: async (paymentId, status, additionalData = {}) => {
    return await apiRequest(`payments/${paymentId}`, {
      method: 'PATCH',
      body: JSON.stringify({
        status,
        ...additionalData
      })
    });
  },

  // 환불 처리
  refund: async (paymentId, refundData) => {
    return await apiRequest(`payments/${paymentId}`, {
      method: 'PATCH',
      body: JSON.stringify({
        status: 'refunded',
        refunded_at: new Date().toISOString(),
        ...refundData
      })
    });
  }
};

/**
 * 정산 API
 */
const settlementAPI = {
  // 정산 목록
  list: async (params = {}) => {
    const queryParams = new URLSearchParams({
      page: params.page || API_CONFIG.defaultPage,
      limit: params.limit || API_CONFIG.defaultLimit,
      ...params
    });
    return await apiRequest(`settlements?${queryParams}`);
  },

  // 선생님별 정산 내역
  getByCounselor: async (counselorId, params = {}) => {
    const response = await settlementAPI.list(params);
    return {
      ...response,
      data: response.data.filter(s => s.counselor_id === counselorId)
    };
  },

  // 정산 생성
  create: async (settlementData) => {
    return await apiRequest('settlements', {
      method: 'POST',
      body: JSON.stringify(settlementData)
    });
  }
};

/**
 * 신고 API
 */
const reportAPI = {
  // 신고 생성
  create: async (reportData) => {
    return await apiRequest('reports', {
      method: 'POST',
      body: JSON.stringify(reportData)
    });
  },

  // 신고 목록
  list: async (params = {}) => {
    const queryParams = new URLSearchParams({
      page: params.page || API_CONFIG.defaultPage,
      limit: params.limit || API_CONFIG.defaultLimit,
      ...params
    });
    return await apiRequest(`reports?${queryParams}`);
  },

  // 신고 처리
  resolve: async (reportId, resolveData) => {
    return await apiRequest(`reports/${reportId}`, {
      method: 'PATCH',
      body: JSON.stringify({
        status: 'resolved',
        resolved_at: new Date().toISOString(),
        ...resolveData
      })
    });
  }
};

/**
 * 알림 API
 */
const notificationAPI = {
  // 사용자 알림 조회
  getByUser: async (userId, params = {}) => {
    const response = await apiRequest(`notifications?limit=${params.limit || 50}`);
    return {
      ...response,
      data: response.data.filter(n => n.user_id === userId)
    };
  },

  // 알림 읽음 처리
  markAsRead: async (notificationId) => {
    return await apiRequest(`notifications/${notificationId}`, {
      method: 'PATCH',
      body: JSON.stringify({
        is_read: true,
        read_at: new Date().toISOString()
      })
    });
  },

  // 알림 생성
  create: async (notificationData) => {
    return await apiRequest('notifications', {
      method: 'POST',
      body: JSON.stringify(notificationData)
    });
  }
};

/**
 * 포인트 API
 */
const pointAPI = {
  // 포인트 내역 조회
  getHistory: async (userId, params = {}) => {
    const response = await apiRequest(`point_history?limit=${params.limit || 100}`);
    return {
      ...response,
      data: response.data.filter(p => p.user_id === userId)
    };
  },

  // 포인트 적립/차감
  create: async (pointData) => {
    return await apiRequest('point_history', {
      method: 'POST',
      body: JSON.stringify(pointData)
    });
  }
};

// Export
if (typeof window !== 'undefined') {
  window.API = {
    user: userAPI,
    counselor: counselorAPI,
    booking: bookingAPI,
    review: reviewAPI,
    chat: chatAPI,
    consultationType: consultationTypeAPI,
    event: eventAPI,
    notice: noticeAPI,
    payment: paymentAPI,
    settlement: settlementAPI,
    report: reportAPI,
    notification: notificationAPI,
    point: pointAPI,
    APIError
  };
}
