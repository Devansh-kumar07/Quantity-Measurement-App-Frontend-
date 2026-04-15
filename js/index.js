const API = localStorage.getItem('qma_api_base') || 'http://localhost:8080';
if (localStorage.getItem('token')) window.location.href = 'dashboard.html';
const urlParams = new URLSearchParams(window.location.search);
const googleToken = urlParams.get('token');
const googleUsername = urlParams.get('username');
if (googleToken) {
  localStorage.setItem('token', googleToken);
  localStorage.setItem('username', googleUsername || 'User');
  window.location.href = 'dashboard.html';
}
function switchTab(tab) {
  document.querySelectorAll('.tab').forEach((t, i) => {
    t.classList.toggle('active', (tab === 'login' && i === 0) || (tab === 'register' && i === 1));
  });
  document.getElementById('loginForm').classList.toggle('form-hidden', tab !== 'login');
  document.getElementById('registerForm').classList.toggle('form-hidden', tab !== 'register');
}
function showToast(msg, type) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove('show'), 3500);
}
async function login() {
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value;
  if (!username || !password) return showToast('Fill in all fields', 'error');
  try {
    const res = await fetch(`${API}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) });
    const data = await res.json();
    if (!res.ok) return showToast(data.message || 'Login failed', 'error');
    localStorage.setItem('token', data.token);
    localStorage.setItem('username', username);
    showToast('Login successful!', 'success');
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
  } catch (e) { showToast('Cannot connect to server', 'error'); }
}
async function register() {
  const username = document.getElementById('regUsername').value.trim();
  const password = document.getElementById('regPassword').value;
  if (!username || !password) return showToast('Fill in all fields', 'error');
  try {
    const res = await fetch(`${API}/auth/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) });
    if (!res.ok) {
      const data = await res.json();
      return showToast(data.message || 'Registration failed', 'error');
    }
    showToast('Registered! Please login.', 'success');
    setTimeout(() => switchTab('login'), 1000);
  } catch (e) { showToast('Cannot connect to server', 'error'); }
}
function googleLogin() { window.location.href = `${API}/oauth2/authorization/google`; }
document.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const activeTab = document.querySelector('.tab.active').textContent;
    if (activeTab === 'Login') login();
    else register();
  }
});
