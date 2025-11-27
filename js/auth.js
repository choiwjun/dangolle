// 인증 관련 함수 (데모 버전 - 실제 인증 불가)

// 현재 로그인된 사용자 가져오기
const getCurrentUser = () => {
  const user = utils.storage.get('currentUser');
  return user || null;
};

// 로그인 (더미 - 실제 인증 없음)
const login = (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 데모용: 어떤 이메일/비밀번호든 로그인 성공
      if (email && password) {
        const user = DATA.CURRENT_USER;
        utils.storage.set('currentUser', user);
        utils.storage.set('isLoggedIn', true);
        resolve(user);
      } else {
        reject(new Error('이메일과 비밀번호를 입력해주세요.'));
      }
    }, 500);
  });
};

// 회원가입 (더미 - 실제 등록 없음)
const register = (userData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userData.email && userData.password && userData.name && userData.phone) {
        const newUser = {
          id: 'user_' + Date.now(),
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          profileImage: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=4F46E5&color=fff&size=200`,
          createdAt: new Date().toISOString()
        };
        utils.storage.set('currentUser', newUser);
        utils.storage.set('isLoggedIn', true);
        resolve(newUser);
      } else {
        reject(new Error('모든 필드를 입력해주세요.'));
      }
    }, 500);
  });
};

// 로그아웃
const logout = () => {
  utils.storage.remove('currentUser');
  utils.storage.set('isLoggedIn', false);
  window.location.href = 'index.html';
};

// 로그인 체크
const isLoggedIn = () => {
  return utils.storage.get('isLoggedIn') === true;
};

// 로그인 필요 페이지 체크
const requireAuth = (redirectUrl = 'auth.html') => {
  if (!isLoggedIn()) {
    utils.showToast('로그인이 필요한 서비스입니다.', 'warning');
    setTimeout(() => {
      window.location.href = redirectUrl;
    }, 1000);
    return false;
  }
  return true;
};

// SNS 로그인 (더미)
const socialLogin = (provider) => {
  return new Promise((resolve, reject) => {
    utils.showToast(`${provider} 로그인은 데모 버전에서 지원하지 않습니다.`, 'info');
    setTimeout(() => {
      reject(new Error('SNS 로그인은 실제 서비스에서만 가능합니다.'));
    }, 1000);
  });
};

// SMS 인증 요청 (더미)
const requestSMSVerification = (phoneNumber) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      utils.showToast('인증번호가 발송되었습니다. (데모: 123456)', 'success');
      resolve({ code: '123456', expiresAt: Date.now() + 180000 }); // 3분
    }, 1000);
  });
};

// SMS 인증 확인 (더미)
const verifySMSCode = (phoneNumber, code) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (code === '123456') {
        utils.showToast('인증이 완료되었습니다.', 'success');
        resolve(true);
      } else {
        utils.showToast('인증번호가 올바르지 않습니다.', 'error');
        reject(new Error('Invalid code'));
      }
    }, 500);
  });
};

// 비밀번호 재설정 요청 (더미)
const requestPasswordReset = (email) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      utils.showToast('비밀번호 재설정 링크가 이메일로 발송되었습니다. (데모)', 'success');
      resolve(true);
    }, 1000);
  });
};

// 비밀번호 변경 (더미)
const changePassword = (oldPassword, newPassword) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (newPassword && newPassword.length >= 8) {
        utils.showToast('비밀번호가 변경되었습니다.', 'success');
        resolve(true);
      } else {
        utils.showToast('비밀번호는 8자 이상이어야 합니다.', 'error');
        reject(new Error('Password too short'));
      }
    }, 500);
  });
};

// Export
if (typeof window !== 'undefined') {
  window.auth = {
    getCurrentUser,
    login,
    register,
    logout,
    isLoggedIn,
    requireAuth,
    socialLogin,
    requestSMSVerification,
    verifySMSCode,
    requestPasswordReset,
    changePassword
  };
}
