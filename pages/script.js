/* ── CONFIG ── Replace these values ── */
const BIRTH_DATE      = '2006-05-05'; // ← Her birthday  YYYY-MM-DD
const YOUR_WHATSAPP   = '237652238804'; // ← Your WhatsApp number with country code, no +

/* ── Custom Cursor ── */
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});
document.querySelectorAll('a,button,.photo-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
});

/* ── Petals ── */
const field   = document.getElementById('petalField');
const colors  = ['#e8547a','#f7b8c8','#d4a853','#c0395c','#fff5f7'];
for (let i = 0; i < 28; i++) {
  const p = document.createElement('div');
  p.className = 'petal';
  const size = 6 + Math.random() * 10;
  p.style.cssText = `
    left:${Math.random()*100}vw;
    width:${size}px; height:${size}px;
    background:${colors[Math.floor(Math.random()*colors.length)]};
    animation-duration:${6+Math.random()*10}s;
    animation-delay:${Math.random()*10}s;
    opacity:${.3+Math.random()*.5};
  `;
  field.appendChild(p);
}

/* ── Scroll-reveal photos ── */
const cards = document.querySelectorAll('.photo-card');
const io = new IntersectionObserver(entries => {
  entries.forEach((e,i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 120);
      io.unobserve(e.target);
    }
  });
}, { threshold: .15 });
cards.forEach(c => io.observe(c));

/* ── Lightbox ── */
const lb      = document.getElementById('lightbox');
const lbImg   = document.getElementById('lbImg');
const lbVideo = document.getElementById('lbVideo');
const lbClose = document.getElementById('lbClose');
cards.forEach(card => {
  card.addEventListener('click', () => {
    const type = card.dataset.type || 'image';
    if (type === 'video') {
      lbVideo.src = card.dataset.src;
      lbVideo.style.display = 'block';
      lbVideo.play();
      lbImg.style.display = 'none';
    } else {
      lbImg.src = card.querySelector('img').src;
      lbImg.style.display = 'block';
      lbVideo.pause();
      lbVideo.style.display = 'none';
      lbVideo.src = '';
    }
    lb.classList.add('open');
  });
});
const closeLightbox = () => {
  lb.classList.remove('open');
  lbVideo.pause();
  lbVideo.src = '';
};
lbClose.addEventListener('click', closeLightbox);
lb.addEventListener('click', e => {
  if (e.target === lb) closeLightbox();
});

/* ── Age Countdown ── */
function updateCountdown() {
  const birth = new Date(BIRTH_DATE);
  const now   = new Date();
  let years   = now.getFullYear() - birth.getFullYear();
  let months  = now.getMonth()    - birth.getMonth();
  let days    = now.getDate()     - birth.getDate();
  if (days < 0) {
    months--;
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  const totalMs = now - birth;
  const hrs  = Math.floor((totalMs % 86400000) / 3600000);
  const mins = Math.floor((totalMs % 3600000)  / 60000);
  const secs = Math.floor((totalMs % 60000)    / 1000);
  document.getElementById('cdYears').textContent  = years;
  document.getElementById('cdMonths').textContent = months;
  document.getElementById('cdDays').textContent   = days;
  document.getElementById('cdHours').textContent  = hrs;
  document.getElementById('cdMins').textContent   = mins;
  document.getElementById('cdSecs').textContent   = secs;
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ── WhatsApp Send ── */
document.getElementById('sendBtn').addEventListener('click', () => {
  const name = document.getElementById('senderName').value.trim();
  const msg  = document.getElementById('wishMsg').value.trim();
  if (!msg) {
    alert('Please write a birthday wish first! 💌');
    return;
  }
  const text = `🎂 *Birthday Wish from ${name || 'Your website visitor'}*\n\n${msg}\n\n— Sent from her birthday page 🌹`;
  const url  = `https://wa.me/${YOUR_WHATSAPP}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
  document.getElementById('successMsg').style.display = 'block';
  setTimeout(() => document.getElementById('successMsg').style.display = 'none', 5000);
});

/* ── Birthday confetti burst on load ── */
window.addEventListener('load', () => {
  for (let i = 0; i < 60; i++) {
    setTimeout(() => {
      const dot = document.createElement('div');
      const x = Math.random() * 100;
      const y = Math.random() * 40;
      dot.style.cssText = `
        position:fixed; left:${x}vw; top:${y}vh;
        width:8px; height:8px; border-radius:50%;
        background:${colors[Math.floor(Math.random()*colors.length)]};
        pointer-events:none; z-index:999;
        animation: fall ${2+Math.random()*2}s ease-out forwards;
        opacity:.9;
      `;
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 4000);
    }, i * 50);
  }
});
