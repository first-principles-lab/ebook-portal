/**
 * 환경변수 로더
 * Vercel 환경변수를 클라이언트에 주입
 */

(function() {
  // 개발 모드 감지
  const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  
  if (isDev) {
    // 로컬 개발 모드: 더미 값 사용
    window.VITE_FRONTEND_FORGE_API_KEY = 'dev-key';
    window.VITE_FRONTEND_FORGE_API_URL = 'http://localhost:3000';
    console.log('[Env] Development mode - using dummy values');
  } else {
    // Vercel 프로덕션: 메타 태그에서 가져오기
    const apiKeyMeta = document.querySelector('meta[name="api-key"]');
    const apiUrlMeta = document.querySelector('meta[name="api-url"]');
    
    window.VITE_FRONTEND_FORGE_API_KEY = apiKeyMeta ? apiKeyMeta.content : '';
    window.VITE_FRONTEND_FORGE_API_URL = apiUrlMeta ? apiUrlMeta.content : '';
    
    console.log('[Env] Production mode - loaded from meta tags');
  }
  
  console.log('[Env] API Key loaded:', !!window.VITE_FRONTEND_FORGE_API_KEY);
  console.log('[Env] API URL loaded:', !!window.VITE_FRONTEND_FORGE_API_URL);
})();
