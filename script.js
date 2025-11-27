const themeButtons = document.querySelectorAll('.theme-selector button');
const timeButtons = document.querySelectorAll('.time-selector button');

let theme = 'mountain';
let manualTime = null; // здесь будет храниться выбранное вручную время

const mountain = document.querySelector('.mountain');
const beach = document.querySelector('.beach');
const forest = document.querySelector('.forest');
const sun = document.querySelector('.sun');
const moon = document.querySelector('.moon');
const sky = document.querySelector('.sky');

// Определяем время суток (авто или вручную)
function getTimeOfDay(){
  if(manualTime) return manualTime; // если выбрали вручную — используем его
  const hour = new Date().getHours();
  if(hour>=6 && hour<12) return 'morning';
  if(hour>=12 && hour<18) return 'day';
  if(hour>=18 && hour<21) return 'evening';
  return 'night';
}

// Смена темы
function updateTheme(){
  mountain.style.opacity = theme==='mountain'?1:0;
  beach.style.opacity = theme==='beach'?1:0;
  forest.style.opacity = theme==='forest'?1:0;
}

// Смена времени суток
function updateTime(){
  const time = getTimeOfDay();

  // Солнце и Луна
  if(time==='morning'){ sun.style.opacity=1; sun.style.top='20%'; sun.style.left='20%'; moon.style.opacity=0; }
  if(time==='day'){ sun.style.opacity=1; sun.style.top='10%'; sun.style.left='50%'; moon.style.opacity=0; }
  if(time==='evening'){ sun.style.opacity=1; sun.style.top='25%'; sun.style.left='70%'; moon.style.opacity=0; }
  if(time==='night'){ sun.style.opacity=0; moon.style.opacity=1; moon.style.top='15%'; moon.style.left='60%'; }

  // Изменение цвета неба
  if(theme==='mountain'){
    if(time==='morning') sky.style.background = 'linear-gradient(to top,#FFEFBA,#FFFFFF)';
    if(time==='day') sky.style.background = 'linear-gradient(to top,#87CEEB,#1E90FF)';
    if(time==='evening') sky.style.background = 'linear-gradient(to top,#FF7E5F,#FEB47B)';
    if(time==='night') sky.style.background = 'linear-gradient(to top,#0D1B2A,#1B263B)';
  }
  if(theme==='beach'){
    if(time==='morning') sky.style.background = 'linear-gradient(to top,#FFF5BA,#B0E0E6)';
    if(time==='day') sky.style.background = 'linear-gradient(to top,#87CEFA,#00BFFF)';
    if(time==='evening') sky.style.background = 'linear-gradient(to top,#FFA17F,#00223E)';
    if(time==='night') sky.style.background = 'linear-gradient(to top,#0B0C10,#1F2833)';
  }
  if(theme==='forest'){
    if(time==='morning') sky.style.background = 'linear-gradient(to top,#D4EFDF,#A3E4D7)';
    if(time==='day') sky.style.background = 'linear-gradient(to top,#76D7C4,#1ABC9C)';
    if(time==='evening') sky.style.background = 'linear-gradient(to top,#145A32,#196F3D)';
    if(time==='night') sky.style.background = 'linear-gradient(to top,#0B3D0B,#1D2F1D)';
  }
}

// Кнопки выбора темы
themeButtons.forEach(btn=>{
  btn.addEventListener('click',()=>{
    theme = btn.dataset.theme;
    updateTheme();
    updateTime();
  });
});

// Кнопки выбора времени
timeButtons.forEach(btn=>{
  btn.addEventListener('click',()=>{
    manualTime = btn.dataset.time;
    updateTime();
  });
});

// Инициализация
window.addEventListener('load', ()=>{
  updateTheme();
  updateTime();
  setInterval(updateTime,60000); // обновление каждую минуту
});

function updateActiveTimeButton(){
  timeButtons.forEach(btn => btn.classList.remove('active'));
  const currentTime = getTimeOfDay();
  const activeBtn = document.querySelector(`.time-selector button[data-time="${currentTime}"]`);
  if(activeBtn) activeBtn.classList.add('active');
}

// В updateTime() в конце добавляем
updateActiveTimeButton();


const weather = document.getElementById("weather-container");

function clearWeather() {
    weather.innerHTML = "";
}

/* --- СНЕГ --- */
function createSnow() {
    clearWeather();
    for (let i = 0; i < 80; i++) {
        const snow = document.createElement("div");
        snow.className = "snowflake";
        snow.style.left = Math.random() * 100 + "vw";
        snow.style.animationDuration = 3 + Math.random() * 5 + "s";
        weather.appendChild(snow);
    }
}

/* --- ДОЖДЬ --- */
function createRain() {
    clearWeather();
    for (let i = 0; i < 120; i++) {
        const drop = document.createElement("div");
        drop.className = "drop";
        drop.style.left = Math.random() * 100 + "vw";
        drop.style.animationDuration = 0.8 + Math.random() * 0.5 + "s";
        weather.appendChild(drop);
    }
}

/* --- ВЕТЕР / ЛИСТЬЯ --- */
function createWind() {
    clearWeather();
    for (let i = 0; i < 40; i++) {
        const leaf = document.createElement("div");
        leaf.className = "leaf";
        leaf.style.top = Math.random() * 70 + "vh";
        leaf.style.left = -50 - Math.random() * 100 + "px";
        leaf.style.animationDuration = 4 + Math.random() * 6 + "s";
        weather.appendChild(leaf);
    }
}
document.querySelectorAll(".theme-selector button").forEach(btn => {
    btn.addEventListener("click", () => {
        const t = btn.dataset.theme;
        document.body.dataset.theme = t;

        if (t === "mountain") createSnow();
        if (t === "beach") createWind();
        if (t === "forest") createRain();
    });
});


// --- STARFIELD SCRIPT ---
(function(){
  const container = document.getElementById('starfield');
  if(!container) return;

  const STAR_COUNT = 160;     // сколько статичных звёзд
  const SHOOT_INTERVAL = 8000; // мс: интервал между падающими звездами (примерно)
  const nightOnly = true;     // true = звёзды видны только при body.dataset.time === 'night'

  // helper
  function rand(min, max){ return Math.random() * (max - min) + min; }

  // генерация статичных звёзд
  function createStars(){
    container.innerHTML = '';
    for(let i=0;i<STAR_COUNT;i++){
      const s = document.createElement('div');
      const sizeClass = (Math.random() < 0.7) ? 'size-s' : (Math.random() < 0.85 ? 'size-m' : 'size-l');
      s.className = 'star ' + sizeClass;
      s.style.left = rand(0,100) + 'vw';
      s.style.top  = rand(0,100) + 'vh';

      // случайное задерживание и длительность мерцания
      const dur = rand(2.0, 6.0);
      const delay = rand(0, 6.0);
      s.style.animation = `twinkle ${dur}s linear ${delay}s infinite`;

      // немного вариаций в яркости
      s.style.opacity = 0;
      container.appendChild(s);
    }
  }

  // падающая звезда
  function shootStar(){
    const s = document.createElement('div');
    s.className = 'shooting';
    // стартовая и конечная точки (случай в верхней половине -> диагонально к нижнему краю)
    const sx = rand(10, 80); // стартовая левые% вьюпорта
    const sy = rand(5, 40);  // стартовый топ%
    const dx = sx + rand(20, 50); // куда сместится (вправо)
    const dy = sy + rand(30, 60); // куда сместится вниз

    s.style.setProperty('--sx', sx + 'vw');
    s.style.setProperty('--sy', sy + 'vh');
    s.style.setProperty('--ex', dx + 'vw');
    s.style.setProperty('--ey', dy + 'vh');

    // положим элемент в контейнер
    container.appendChild(s);

    // длительность полёта
    const dur = rand(0.8, 1.6);
    s.style.animation = `shoot ${dur}s ease-in-out forwards`;
    // удаляем элемент после анимации
    setTimeout(()=> s.remove(), dur*1000 + 100);
  }

  // переключаем звёзды в зависимости от времени (опция: только ночью)
  function shouldShowStars(){
    if(!nightOnly) return true;
    const t = document.body.dataset.time || getTimeOfDay();
    return t === 'night';
  }

  // helper: дефолтное определение времени суток (как у тебя в проекте)
  function getTimeOfDay(){
    const hour = new Date().getHours();
    if(hour>=6 && hour<12) return 'morning';
    if(hour>=12 && hour<18) return 'day';
    if(hour>=18 && hour<21) return 'evening';
    return 'night';
  }

  // инициализация
  function initStarfield(){
    if(!shouldShowStars()){
      container.style.display = 'none';
      return;
    }else{
      container.style.display = 'block';
    }

    createStars();

    // случайные падающие звезды
    setInterval(()=>{
      // 50% шанс в каждом интервале, чтобы не было слишком часто
      if(Math.random() < 0.6) shootStar();
    }, SHOOT_INTERVAL + Math.random()*SHOOT_INTERVAL);
  }

  // Перезапуск при смене времени/темы (если у тебя есть ручная смена)
  function onThemeOrTimeChange(){
    // показываем/скрываем в зависимости от ночи
    if(shouldShowStars()){
      container.style.display = 'block';
      // если нет звёзд — создаём
      if(!container.querySelector('.star')) createStars();
    } else {
      container.style.display = 'none';
      container.innerHTML = '';
    }
  }

  // наблюдаем за изменением атрибутов body (data-time), чтобы динамически обновлять
  const observer = new MutationObserver((mutationsList)=>{
    for(const m of mutationsList){
      if(m.type === 'attributes' && (m.attributeName === 'data-time' || m.attributeName === 'data-theme')){
        onThemeOrTimeChange();
      }
    }
  });
  observer.observe(document.body, { attributes: true });

  // старт
  initStarfield();

  // полезно: если пользователь вручную включит ночу (кнопка), можно сразу перезапустить
  window.initStarfield = initStarfield;
})();
document.querySelectorAll('.details-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.card');
    card.classList.toggle('open');

    btn.textContent = card.classList.contains('open')
      ? "Скрыть"
      : "Подробнее";
  });
});



document.addEventListener("DOMContentLoaded", () => {

  const items = document.querySelectorAll('.quest-item');
  const popup = document.getElementById('quest-popup');
  const closePopup = document.getElementById('close-popup');

  items.forEach(item => {
    item.addEventListener('click', () => {
      popup.classList.remove("hidden");
    });
  });

  closePopup.addEventListener('click', () => {
    popup.classList.add("hidden");
  });

});
