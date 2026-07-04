const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Date picker min = today
const di = document.getElementById('b-date');
if (di) di.min = new Date().toISOString().split('T')[0];

// Subtle hero parallax
window.addEventListener('scroll', () => {
  const bg = document.getElementById('hero-bg');
  if (bg) bg.style.transform = `scale(1.03) translateY(${window.scrollY * 0.15}px)`;
});

function submitForm() {
  const name = document.getElementById('fname').value.trim();
  const phone = document.getElementById('fphone').value.trim();
  if (!name || !phone) { alert('Please enter your name and phone number so Chris can call you back.'); return; }
  document.getElementById('contact-form').style.display = 'none';
  document.getElementById('form-success').style.display = 'block';
  console.log('Callback Lead:', { name, phone, service: document.getElementById('fservice').value, notes: document.getElementById('fnotes').value });
}

function submitBooking() {
  const fname = document.getElementById('b-fname').value.trim();
  const phone = document.getElementById('b-phone').value.trim();
  const address = document.getElementById('b-address').value.trim();
  const service = document.getElementById('b-service').value;
  if (!fname || !phone || !address || !service) { alert('Please fill in your name, phone, address, and service type to book.'); return; }
  document.getElementById('booking-form').style.display = 'none';
  document.getElementById('booking-success').style.display = 'block';
  console.log('Booking:', { name: fname + ' ' + document.getElementById('b-lname').value, phone, email: document.getElementById('b-email').value, address, service, date: document.getElementById('b-date').value, time: document.getElementById('b-time').value, notes: document.getElementById('b-notes').value });
}

function switchTab(tab, e) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  if (e && e.target) e.target.classList.add('active');
}

function openLightbox(el) {
  const img = el.querySelector('img');
  const label = el.querySelector('.g-label');
  document.getElementById('lightbox-img').src = img.src.replace('w=600','w=1200').replace('w=900','w=1400');
  document.getElementById('lightbox-img').alt = img.alt;
  document.getElementById('lightbox-caption').textContent = label ? label.textContent : '';
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
