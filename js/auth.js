/**
 * 🔐 用戶認證模塊
 * 處理用戶登錄、註冊和會話管理
 */
const AuthService = (function () {
    let isAuthenticated = false;
    let currentUsername = null;
    let onAuthChangeCallback = null;
    function init() { const savedUser = StorageService.getCurrentUser(); if (savedUser && savedUser.username) { isAuthenticated = true; currentUsername = savedUser.username; triggerAuthChange(); } }
    function login(username, password) { if (!username || !password) { return { success: false, message: '請輸入用戶名和密碼' }; } username = username.trim(); if (!StorageService.validateUser(username, password)) { return { success: false, message: '用戶名或密碼錯誤' }; } isAuthenticated = true; currentUsername = username; StorageService.setCurrentUser(username); StorageService.saveLoginHistory(username); triggerAuthChange(); return { success: true, message: '登錄成功！' }; }
    function register(username, password) { if (!username || !password) { return { success: false, message: '請輸入用戶名和密碼' }; } username = username.trim(); if (username.length < 2 || username.length > 20) { return { success: false, message: '用戶名長度需在 2-20 字之間' }; } if (password.length < 3) { return { success: false, message: '密碼長度至少為 3 位' }; } if (StorageService.userExists(username)) { return { success: false, message: '該用戶名已被使用' }; } StorageService.saveUser(username, password); isAuthenticated = true; currentUsername = username; StorageService.setCurrentUser(username); StorageService.saveLoginHistory(username); triggerAuthChange(); return { success: true, message: '註冊成功！' }; }
    function logout() { isAuthenticated = false; currentUsername = null; StorageService.clearCurrentUser(); triggerAuthChange(); }
    function isLoggedIn() { return isAuthenticated; }
    function getCurrentUser() { return currentUsername; }
    function onAuthChange(callback) { onAuthChangeCallback = callback; }
    function triggerAuthChange() { if (onAuthChangeCallback) { onAuthChangeCallback({ isAuthenticated, username: currentUsername }); } }
    return { init, login, register, logout, isLoggedIn, getCurrentUser, onAuthChange };
})();