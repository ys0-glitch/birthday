
function startCelebration() {
  document.getElementById('music').play();
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const confettis = Array.from({length: 200}).map(() => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    r: Math.random() * 6 + 2,
    d: Math.random() * 10 + 10,
    color: `hsl(${Math.random() * 360}, 100%, 70%)`
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettis.forEach(c => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, 2 * Math.PI);
      ctx.fillStyle = c.color;
      ctx.fill();
    });
  }

  function update() {
    confettis.forEach(c => {
      c.y += Math.sin(c.d / 2) + 2;
      if (c.y > canvas.height) c.y = -10;
    });
  }

  function animate() {
    draw();
    update();
    requestAnimationFrame(animate);
  }

  animate();
}
// 🎈 إنشاء البلونات
const balloonContainer = document.getElementById('balloons');
for (let i = 0; i < 15; i++) {
  const balloon = document.createElement('div');
  balloon.classList.add('balloon');
  balloon.textContent = '🎈';
  balloon.style.left = `${Math.random() * 100}%`;
  balloon.style.animationDelay = `${Math.random() * 4}s`;
  balloonContainer.appendChild(balloon);
}
