// Плавный скролл при клике на ссылки
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Плавный скролл
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Таймер с часы:минуты:секунды
let totalSeconds = 0;

function updateTimer() {
  totalSeconds++;

  let hours = Math.floor(totalSeconds / 3600);
  let minutes = Math.floor((totalSeconds % 3600) / 60);
  let seconds = totalSeconds % 60;

  let hStr = hours < 10 ? "0" + hours : hours;
  let mStr = minutes < 10 ? "0" + minutes : minutes;
  let sStr = seconds < 10 ? "0" + seconds : seconds;

  document.getElementById("page-timer").textContent = `${hStr}:${mStr}:${sStr}`;
}

// Запуск таймера каждую секунду
setInterval(updateTimer, 1000);
