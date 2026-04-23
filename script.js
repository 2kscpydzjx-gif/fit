const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

if (burger && nav) {
  burger.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

const heroCards = Array.from(document.querySelectorAll('.hero-card'));
const heroDotsWrap = document.getElementById('heroDots');
let heroIndex = 0;

function renderDots() {
  heroCards.forEach((_, index) => {
    const dot = document.createElement('button');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => setHero(index));
    heroDotsWrap.appendChild(dot);
  });
}

function setHero(index) {
  heroCards.forEach((card, i) => card.classList.toggle('active', i === index));
  [...heroDotsWrap.children].forEach((dot, i) => dot.classList.toggle('active', i === index));
  heroIndex = index;
}

if (heroCards.length && heroDotsWrap) {
  renderDots();
  setInterval(() => {
    const next = (heroIndex + 1) % heroCards.length;
    setHero(next);
  }, 4500);
}

const stats = document.querySelectorAll('[data-target]');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.target);
    let value = 0;
    const step = Math.max(1, Math.ceil(target / 35));
    const timer = setInterval(() => {
      value += step;
      if (value >= target) {
        value = target;
        clearInterval(timer);
      }
      el.textContent = `${value}`;
    }, 30);
    statsObserver.unobserve(el);
  });
}, { threshold: 0.4 });

stats.forEach(stat => statsObserver.observe(stat));

const bmiForm = document.getElementById('bmiForm');
const bmiResult = document.getElementById('bmiResult');

if (bmiForm && bmiResult) {
  bmiForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const height = Number(document.getElementById('height').value);
    const weight = Number(document.getElementById('weight').value);

    if (!height || !weight || height < 50 || weight < 20) {
      bmiResult.textContent = 'Введи коректні дані.';
      return;
    }

    const bmi = weight / ((height / 100) ** 2);
    let status = '';

    if (bmi < 18.5) status = 'Недостатня вага';
    else if (bmi < 25) status = 'Норма';
    else if (bmi < 30) status = 'Надлишкова вага';
    else status = 'Ожиріння';

    bmiResult.textContent = `BMI: ${bmi.toFixed(1)} — ${status}`;
  });
}
