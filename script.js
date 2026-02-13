
/* slideshow */
let slides = document.querySelectorAll('.slideshow img');
let index = 0;

setInterval(() => {
  slides[index].classList.remove('active');
  index = (index + 1) % slides.length;
  slides[index].classList.add('active');
}, 3000);

/* hearts */
const heartContainer = document.querySelector('.hearts');

setInterval(() => {
  const heart = document.createElement('span');
  heart.innerHTML = '💖';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
  heartContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}, 300);
