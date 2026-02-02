/**
 * 🗄️ 數據存儲服務
 * 使用 LocalStorage 進行前端數據持久化
 */
const StorageService = (function() {
    const KEYS = { USERS: 'snake_users', CURRENT_USER: 'snake_current_user', GAME_RECORDS: 'snake_game_records', LOGIN_HISTORY: 'snake_login_history' };
    function getData(key) { try { const data = localStorage.getItem(key); return data ? JSON.parse(data) : null; } catch (error) { console.error('讀取數據失敗:', error); return null; } }
    function setData(key, data) { try { localStorage.setItem(key, JSON.stringify(data)); return true; } catch (error) { console.error('保存數據失敗:', error); return false; } }
    function getUsers() { return getData(KEYS.USERS) || {}; }
    function saveUser(username, password) { const users = getUsers(); users[username] = { password: password, createdAt: new Date().toISOString() }; return setData(KEYS.USERS, users); }
    function validateUser(username, password) { const users = getUsers(); const user = users[username]; return user && user.password === password; }
    function userExists(username) { const users = getUsers(); return !!users[username]; }
    function setCurrentUser(username) { setData(KEYS.CURRENT_USER, { username, loginAt: new Date().toISOString() }); }
    function getCurrentUser() { return getData(KEYS.CURRENT_USER); }
    function clearCurrentUser() { localStorage.removeItem(KEYS.CURRENT_USER); }
    function saveGameRecord(record) { const records = getGameRecords(); records.push({ ...record, playedAt: new Date().toISOString() }); setData(KEYS.GAME_RECORDS, records); }
    function getGameRecords() { return getData(KEYS.GAME_RECORDS) || []; }
    function getUserGameRecords(username) { const records = getGameRecords(); return records.filter(r => r.username === username).sort((a, b) => new Date(b.playedAt) - new Date(a.playedAt)); }
    function getUserHighScore(username) { const records = getUserGameRecords(username); if (records.length === 0) return 0; return Math.max(...records.map(r => r.score)); }
    function getLeaderboard(limit = 10) { const records = getGameRecords(); const userBestScores = {}; records.forEach(record => { if (!userBestScores[record.username] || record.score > userBestScores[record.username].score) { userBestScores[record.username] = record; } }); return Object.values(userBestScores).sort((a, b) => b.score - a.score).slice(0, limit); }
    function saveLoginHistory(username) { const history = getLoginHistory(); history.push({ username, loginAt: new Date().toISOString() }); setData(KEYS.LOGIN_HISTORY, history); }
    function getLoginHistory() { return getData(KEYS.LOGIN_HISTORY) || []; }
    return { getUsers, saveUser, validateUser, userExists, setCurrentUser, getCurrentUser, clearCurrentUser, saveGameRecord, getGameRecords, getUserGameRecords, getUserHighScore, getLeaderboard, saveLoginHistory, getLoginHistory };
})();