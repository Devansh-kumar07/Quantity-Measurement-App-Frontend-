const dashboardUrl = new URL('../dashboard.html', window.location.href).toString();
const loginUrl = new URL('../index.html', window.location.href).toString();
const params = new URLSearchParams(window.location.search);
const token = params.get('token');
const username = params.get('username');
if (token) {
  localStorage.setItem('token', token);
  localStorage.setItem('username', username || 'User');
  window.location.href = dashboardUrl;
} else {
  window.location.href = loginUrl;
}
