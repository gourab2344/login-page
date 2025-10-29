// ====== Show / Hide Password Toggle ======
const passwordInput = document.getElementById('password');
const toggleBtn = document.createElement('span');

// Add eye icon
toggleBtn.innerHTML = '👁️';
toggleBtn.style.position = 'absolute';
toggleBtn.style.right = '10px';
toggleBtn.style.top = '10px';
toggleBtn.style.cursor = 'pointer';
toggleBtn.style.userSelect = 'none';

// Insert icon inside password input field container
passwordInput.parentElement.style.position = 'relative';
passwordInput.parentElement.appendChild(toggleBtn);

toggleBtn.addEventListener('click', () => {
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    toggleBtn.innerHTML = '🙈';
  } else {
    passwordInput.type = 'password';
    toggleBtn.innerHTML = '👁️';
  }
});


// ====== Simple Login Validation ======
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (username === '' || password === '') {
    alert('⚠️ Please fill in both fields.');
    return;
  }

  if (password.length < 6) {
    alert('🔒 Password must be at least 6 characters.');
    return;
  }

  // Success animation
  const btn = document.querySelector('.btn');
  btn.innerText = 'Logging in...';
  btn.style.background = 'linear-gradient(90deg, #00ff88, #00d4ff)';
  btn.disabled = true;

  setTimeout(() => {
    alert(`✅ Welcome back, ${username}!`);
    btn.innerText = 'Login';
    btn.disabled = false;
  }, 1500);
});
