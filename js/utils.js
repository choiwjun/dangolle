// 유틸리티 함수 모음

// 로컬 스토리지 관리
const storage = {
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('localStorage set error:', e);
    }
  },
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) {
      console.error('localStorage get error:', e);
      return null;
    }
  },
  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error('localStorage remove error:', e);
    }
  },
  clear: () => {
    try {
      localStorage.clear();
    } catch (e) {
      console.error('localStorage clear error:', e);
    }
  }
};

// 날짜 포맷팅
const formatDate = (dateString) => {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatDateTime = (dateString) => {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}`;
};

const formatTime = (dateString) => {
  const date = new Date(dateString);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

// 상대 시간 표시 (예: "2시간 전", "3일 전")
const formatRelativeTime = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}일 전`;
  if (hours > 0) return `${hours}시간 전`;
  if (minutes > 0) return `${minutes}분 전`;
  return '방금 전';
};

// 가격 포맷팅
const formatPrice = (price) => {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW'
  }).format(price);
};

const formatNumber = (num) => {
  return new Intl.NumberFormat('ko-KR').format(num);
};

// 거리 계산 (Haversine formula)
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // 지구 반지름 (km)
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return distance;
};

const deg2rad = (deg) => {
  return deg * (Math.PI / 180);
};

// 거리 포맷팅
const formatDistance = (distance) => {
  if (distance < 1) {
    return `${Math.round(distance * 1000)}m`;
  }
  return `${distance.toFixed(1)}km`;
};

// URL 파라미터 가져오기
const getUrlParameter = (name) => {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
};

// 별점 HTML 생성
const generateStarRating = (rating, maxStars = 5) => {
  let stars = '';
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star text-yellow-400"></i>';
  }
  if (hasHalfStar) {
    stars += '<i class="fas fa-star-half-alt text-yellow-400"></i>';
  }
  const emptyStars = maxStars - fullStars - (hasHalfStar ? 1 : 0);
  for (let i = 0; i < emptyStars; i++) {
    stars += '<i class="far fa-star text-yellow-400"></i>';
  }
  return stars;
};

// 전화번호 포맷팅
const formatPhoneNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11) {
    return cleaned.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
  } else if (cleaned.length === 10) {
    return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
  }
  return phone;
};

// 요일 계산
const getDayOfWeek = (dateString) => {
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const date = new Date(dateString);
  return days[date.getDay()];
};

const getDayOfWeekKorean = (dateString) => {
  const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  const date = new Date(dateString);
  return days[date.getDay()];
};

// 예약 상태 한글 변환
const getBookingStatusText = (status) => {
  const statusMap = {
    'pending': '대기중',
    'confirmed': '확정',
    'completed': '완료',
    'cancelled': '취소됨',
    'noshow': '노쇼'
  };
  return statusMap[status] || status;
};

// 예약 상태 색상
const getBookingStatusColor = (status) => {
  const colorMap = {
    'pending': 'text-yellow-600 bg-yellow-100',
    'confirmed': 'text-blue-600 bg-blue-100',
    'completed': 'text-green-600 bg-green-100',
    'cancelled': 'text-red-600 bg-red-100',
    'noshow': 'text-gray-600 bg-gray-100'
  };
  return colorMap[status] || 'text-gray-600 bg-gray-100';
};

// 결제 상태 한글 변환
const getPaymentStatusText = (status) => {
  const statusMap = {
    'pending': '결제대기',
    'paid': '결제완료',
    'refunded': '환불완료',
    'failed': '결제실패'
  };
  return statusMap[status] || status;
};

// 토스트 알림 (간단한 알림)
const showToast = (message, type = 'info', duration = 3000) => {
  const toastContainer = document.getElementById('toast-container') || createToastContainer();
  
  const toast = document.createElement('div');
  toast.className = `toast ${type} transform transition-all duration-300 ease-in-out translate-x-full`;
  
  const bgColors = {
    'success': 'bg-green-500',
    'error': 'bg-red-500',
    'warning': 'bg-yellow-500',
    'info': 'bg-blue-500'
  };
  
  const icons = {
    'success': '<i class="fas fa-check-circle"></i>',
    'error': '<i class="fas fa-exclamation-circle"></i>',
    'warning': '<i class="fas fa-exclamation-triangle"></i>',
    'info': '<i class="fas fa-info-circle"></i>'
  };
  
  toast.innerHTML = `
    <div class="${bgColors[type]} text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 max-w-md">
      <span class="text-xl">${icons[type]}</span>
      <span class="flex-1">${message}</span>
      <button onclick="this.parentElement.parentElement.remove()" class="text-white hover:text-gray-200">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `;
  
  toastContainer.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.remove('translate-x-full');
  }, 100);
  
  setTimeout(() => {
    toast.classList.add('translate-x-full');
    setTimeout(() => toast.remove(), 300);
  }, duration);
};

const createToastContainer = () => {
  const container = document.createElement('div');
  container.id = 'toast-container';
  container.className = 'fixed top-4 right-4 z-50 flex flex-col gap-2';
  document.body.appendChild(container);
  return container;
};

// 모달 관련
const openModal = (modalId) => {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
};

const closeModal = (modalId) => {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
};

// CSV 다운로드
const downloadCSV = (data, filename) => {
  const csv = arrayToCSV(data);
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const arrayToCSV = (data) => {
  if (!data || data.length === 0) return '';
  
  const headers = Object.keys(data[0]);
  const rows = data.map(row => 
    headers.map(header => {
      const value = row[header];
      return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
    }).join(',')
  );
  
  return [headers.join(','), ...rows].join('\n');
};

// 위치 권한 요청
const requestLocationPermission = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      },
      (error) => {
        reject(error);
      }
    );
  });
};

// 상담사 필터링
const filterCounselors = (counselors, filters) => {
  return counselors.filter(counselor => {
    // 성별 필터
    if (filters.gender && counselor.gender !== filters.gender) {
      return false;
    }

    // 상담 유형 필터
    if (filters.type && !counselor.specialty.includes(filters.type)) {
      return false;
    }

    // 경력 필터
    if (filters.minExperience && counselor.experience < filters.minExperience) {
      return false;
    }

    // 가격 필터
    if (filters.maxPrice && counselor.price > filters.maxPrice) {
      return false;
    }

    // 키워드 검색
    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase();
      const searchText = `${counselor.name} ${counselor.bio} ${counselor.specialty.join(' ')}`.toLowerCase();
      if (!searchText.includes(keyword)) {
        return false;
      }
    }

    // 거리 필터
    if (filters.maxDistance && filters.userLocation) {
      const distance = calculateDistance(
        filters.userLocation.lat,
        filters.userLocation.lng,
        counselor.location.lat,
        counselor.location.lng
      );
      if (distance > filters.maxDistance) {
        return false;
      }
    }

    return true;
  });
};

// 상담사 정렬
const sortCounselors = (counselors, sortBy, userLocation = null) => {
  const sorted = [...counselors];

  switch (sortBy) {
    case 'distance':
      if (userLocation) {
        sorted.sort((a, b) => {
          const distA = calculateDistance(userLocation.lat, userLocation.lng, a.location.lat, a.location.lng);
          const distB = calculateDistance(userLocation.lat, userLocation.lng, b.location.lat, b.location.lng);
          return distA - distB;
        });
      }
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'reviewCount':
      sorted.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    case 'price-low':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      sorted.sort((a, b) => b.price - a.price);
      break;
    default:
      // 기본: 평점순
      sorted.sort((a, b) => b.rating - a.rating);
  }

  return sorted;
};

// Export (브라우저 환경)
if (typeof window !== 'undefined') {
  window.utils = {
    storage,
    formatDate,
    formatDateTime,
    formatTime,
    formatRelativeTime,
    formatPrice,
    formatNumber,
    calculateDistance,
    formatDistance,
    getUrlParameter,
    generateStarRating,
    formatPhoneNumber,
    getDayOfWeek,
    getDayOfWeekKorean,
    getBookingStatusText,
    getBookingStatusColor,
    getPaymentStatusText,
    showToast,
    openModal,
    closeModal,
    downloadCSV,
    requestLocationPermission,
    filterCounselors,
    sortCounselors
  };
}
