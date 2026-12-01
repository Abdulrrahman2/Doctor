// Dr. Care demo frontend. Data is stored only in this browser.
document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('drCareTheme') || 'light';
  root.setAttribute('data-theme', savedTheme);
  const updateThemeButtons = () => document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
    btn.textContent = root.getAttribute('data-theme') === 'dark' ? 'Light mode' : 'Dark mode';
  });
  updateThemeButtons();
  document.querySelectorAll('[data-theme-toggle]').forEach(btn => btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('drCareTheme', next);
    updateThemeButtons();
  }));

  const register = document.getElementById('registerForm');
  if (register) register.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(register).entries());
    localStorage.setItem('drCareDemoUser', JSON.stringify({name:data.name, phone:data.phone, email:data.email}));
    document.getElementById('formMessage').textContent = 'Demo account created. Choose your portal to continue.';
    setTimeout(() => location.href = 'role.html', 800);
  });

  const login = document.getElementById('loginForm');
  if (login) login.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('formMessage').textContent = 'Demo login accepted. Choose your portal.';
    setTimeout(() => location.href = 'role.html', 700);
  });

  document.querySelectorAll('[data-booking-form]').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const bookings = JSON.parse(localStorage.getItem('drCareBookings') || '[]');
    bookings.push({...data, location: location.pathname.includes('hospital') ? 'Hospital' : 'Private clinic', createdAt: new Date().toISOString()});
    localStorage.setItem('drCareBookings', JSON.stringify(bookings));
    form.querySelector('[data-booking-message]').textContent = 'Your demo request has been saved in this browser. This is not a confirmed appointment.';
    form.reset();
  }));

  document.querySelectorAll('[data-demo-action]').forEach(btn => btn.addEventListener('click', () => {
    const message = document.getElementById('globalMessage');
    if (message) message.textContent = btn.dataset.demoAction + ' — sample interface only.';
  }));

  // Do not allow selecting a past date in the appointment demo.
  document.querySelectorAll('input[type="date"]').forEach(input => {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0,10);
    input.min = localDate;
  });
});
