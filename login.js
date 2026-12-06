/* ========================================================
   Login Logic
   ======================================================== */

// Default credentials (in a real app this would be server-side)
const USERS = [
  { username: 'admin', password: 'admin123', name: 'Admin' },
  { username: 'pharmacist', password: 'pharma123', name: 'Pharmacist' }
];

// Check if already logged in
(function checkSession() {
  if (sessionStorage.getItem('pharmacy_user')) {
    window.location.href = 'index.html';
  }
})();


/* --------  Login Handler  -------- */

function handleLogin(e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const errorMsg = document.getElementById('errorMsg');

  // Find matching user
  const user = USERS.find(u =>
    u.username === username && u.password === password
  );

  if (user) {
    // Store session
    sessionStorage.setItem('pharmacy_user', JSON.stringify({
      username: user.username,
      name: user.name,
      loginTime: new Date().toISOString()
    }));

    // Redirect to dashboard
    window.location.href = 'index.html';
  } else {
    // Show error
    errorMsg.textContent = 'Invalid username or password. Please try again.';
    errorMsg.style.display = 'block';

    // Shake the form
    const form = document.getElementById('loginForm');
    form.style.animation = 'shake 0.4s ease';
    setTimeout(() => form.style.animation = '', 400);
  }

  return false;
}


/* --------  Toggle Password Visibility  -------- */

function togglePassword() {
  const pw = document.getElementById('password');
  const btn = document.querySelector('.toggle-pw');
  if (pw.type === 'password') {
    pw.type = 'text';
    btn.textContent = '🙈';
  } else {
    pw.type = 'password';
    btn.textContent = '👁';
  }
}


/* --------  Shake Animation (injected via JS)  -------- */

const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%      { transform: translateX(-8px); }
    40%      { transform: translateX(8px); }
    60%      { transform: translateX(-6px); }
    80%      { transform: translateX(6px); }
  }
`;
document.head.appendChild(style);
