let currentUser = JSON.parse(localStorage.getItem('user') || 'null');

// On page load
window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('token')) {
    showDashboard();
  } else {
    showAuth();
  }
});

function showAuth() {
  document.getElementById('authSection').style.display    = 'block';
  document.getElementById('dashboardSection').style.display = 'none';
  document.getElementById('logoutBtn').style.display      = 'none';
  document.getElementById('navUser').textContent          = '';
}

function showDashboard() {
  document.getElementById('authSection').style.display    = 'none';
  document.getElementById('dashboardSection').style.display = 'block';
  document.getElementById('logoutBtn').style.display      = 'block';
  document.getElementById('navUser').textContent =
    `👤 ${currentUser?.name} (${currentUser?.role})`;
  document.getElementById('userInfo').innerHTML =
    `Logged in as <strong>${currentUser?.name}</strong>
     &nbsp;|&nbsp; Role: <strong>${currentUser?.role}</strong>
     &nbsp;|&nbsp; ${currentUser?.email}`;
  loadTasks();
}

function switchTab(tab, el) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('loginForm').style.display    = tab === 'login'    ? 'block' : 'none';
  document.getElementById('registerForm').style.display = tab === 'register' ? 'block' : 'none';
  clearMsg('authMsg');
}

function showMsg(id, msg, type) {
  const el = document.getElementById(id);
  el.textContent  = msg;
  el.className    = `message ${type}`;
}

function clearMsg(id) {
  const el = document.getElementById(id);
  el.textContent = '';
  el.className   = 'message';
}

async function login() {
  const email    = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  if (!email || !password)
    return showMsg('authMsg', 'Please fill all fields', 'error');

  try {
    const data = await authAPI.login({ email, password });
    if (data.success) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      currentUser = data.user;
      showDashboard();
    } else {
      showMsg('authMsg', data.message, 'error');
    }
  } catch {
    showMsg('authMsg', 'Server error. Is your server running?', 'error');
  }
}

async function register() {
  const name     = document.getElementById('regName').value.trim();
  const email    = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const role     = document.getElementById('regRole').value;

  if (!name || !email || !password)
    return showMsg('authMsg', 'Please fill all fields', 'error');

  try {
    const data = await authAPI.register({ name, email, password, role });
    if (data.success) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      currentUser = data.user;
      showDashboard();
    } else {
      showMsg('authMsg', data.message, 'error');
    }
  } catch {
    showMsg('authMsg', 'Server error. Is your server running?', 'error');
  }
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  currentUser = null;
  showAuth();
}