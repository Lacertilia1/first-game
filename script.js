const player = document.getElementById('player');
const container = document.getElementById('game-container');
const scoreEl = document.getElementById('score');

let score = 0;
let playerPos = 180;
const playerSpeed = 20;
const containerWidth = 400;
const containerHeight = 500;

// Управление игроком
document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') {
        playerPos = Math.max(playerPos - playerSpeed, 0);
        player.style.left = playerPos + 'px';
    } else if (e.key === 'ArrowRight') {
        playerPos = Math.min(playerPos + playerSpeed, containerWidth - 40);
        player.style.left = playerPos + 'px';
    }
});

// Создание падающих объектов
function createFallingObject() {
    const obj = document.createElement('div');
    obj.classList.add('falling-object');
    obj.style.left = Math.random() * (containerWidth - 30) + 'px';
    container.appendChild(obj);

    let objTop = 0;
    const fallSpeed = 3 + Math.random() * 2;

    function fall() {
        objTop += fallSpeed;
        obj.style.top = objTop + 'px';

        const objLeft = parseFloat(obj.style.left);

        // Проверка столкновения с игроком
        if (
            objTop + 30 >= containerHeight - 50 &&
            objLeft + 30 >= playerPos &&
            objLeft <= playerPos + 40
        ) {
            score++;
            scoreEl.textContent = score;
            obj.remove();
            return;
        }

        // Если объект упал
        if (objTop >= containerHeight) {
            obj.remove();
            // Отнимаем очко
            score = Math.max(score - 1, 0);
            scoreEl.textContent = score;

            // Эффект тряски экрана
            shakeScreen(container);
            return;
        }

        requestAnimationFrame(fall);
    }

    requestAnimationFrame(fall);
}

// Создаём новые объекты каждые 1.5 секунды
setInterval(createFallingObject, 1500);

// Функция тряски экрана
function shakeScreen(element) {
    element.style.borderColor = 'red'; // рамка становится красной
    let i = 0;
    const interval = setInterval(() => {
        const x = (Math.random() - 0.5) * 10; // смещение по X
        const y = (Math.random() - 0.5) * 10; // смещение по Y
        element.style.transform = `translate(${x}px, ${y}px)`;
        i++;
        if (i > 10) { // 10 кадров тряски
            clearInterval(interval);
            element.style.transform = 'translate(0,0)';
            element.style.borderColor = '#333'; // возвращаем исходную рамку
        }
    }, 20);
}

