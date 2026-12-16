(() => {
  try {
    const theme = localStorage.getItem('cc_theme');
    if (theme) document.documentElement.dataset.theme = theme;
  } catch {}

  const form = document.querySelector('#demo-login');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('button');
    button.disabled = true;
    const error = document.querySelector('#login-error');
    error.textContent = '';

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.elements.email.value,
          password: form.elements.pass.value
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      const destinations = {
        resident: '/resident/home.html',
        admin: '/admin/dashboard.html',
        guard: '/guard/gate.html'
      };
      const role = data.user.role || 'resident';
      location.assign(destinations[role] || destinations.resident);
    } catch (e) {
      error.textContent = e.message;
      button.disabled = false;
    }
  });
})();