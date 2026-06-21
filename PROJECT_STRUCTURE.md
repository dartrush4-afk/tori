# 📂 СТРУКТУРА ПРОЕКТА

## Обзор файлов Dark Warrior Arena

```
dark-warrior-arena/
│
├── 📄 index.html              # ГЛАВНЫЙ ФАЙЛ - Открыть в браузере!
├── 🎨 styles.css              # Все стили интерфейса
├── ⚙️ game.js                 # Основная игровая логика (2000+ строк)
├── 🔧 config.js               # Конфигурация (враги, оружие, классы)
├── 📖 README.md               # Полная документация игры
├── 🛠️ EXTENDING.md            # Гайд по расширению игры
└── 📋 PROJECT_STRUCTURE.md    # Этот файл
```

---

## 📄 `index.html` - Главный файл

**Что это?**  
Основной HTML файл, который нужно открыть в браузере для запуска игры.

**Содержит:**
- Мета-информацию (кодировка, viewport)
- Canvas для рисования игры
- UI элементы (полосы здоровья, оружие, меню)
- Ссылки на CSS и JS

**Как открыть:**
1. Дважды кликните на `index.html` в папке
2. Или: Правый клик → Открыть с → Браузер
3. Или: Откройте браузер → Ctrl+O → выберите файл

**Не трогайте:** Структуру HTML, только если знаете CSS/JS

---

## 🎨 `styles.css` - Оформление (2000+ строк)

**Что это?**  
Все визуальные стили интерфейса игры.

**Содержит:**
- Стили для полос здоровья и опыта
- Дизайн меню улучшений
- Стили таблицы лидеров
- Эффекты и анимации
- Адаптив для мобильных

**Структура:**
```css
/* Основные стили */
body, canvas, #game-container

/* UI элементы */
#health-bar-container
#experience-bar-container
#player-info
#leaderboard
#upgrade-menu
#weapon-menu

/* Эффекты */
@keyframes slideIn
@keyframes pulse
@keyframes shake
```

**Как изменять:**
- Цвета: ищите HEX коды вроде `#8b0000`
- Размеры: ищите значения вроде `width: 200px`
- Шрифты: ищите `font-size`, `font-family`

---

## ⚙️ `game.js` - Ядро игры (2500+ строк)

**Что это?**  
Вся логика игры: враги, игрок, снаряды, физика, ИИ.

**Основные классы:**

### 🧬 Creature
```javascript
class Creature {
    // Базовый класс для всех живых существ
    constructor(x, y, config)
    takeDamage(amount)
    regenerate(amount)
    update(deltaTime)
    draw(ctx)
}
```
- Параметры: позиция, здоровье, скорость
- Методы: получение урона, обновление, отрисовка

### 🎮 Player (extends Creature)
```javascript
class Player extends Creature {
    // Игрок с прокачкой и эволюцией
    addExperience(amount)
    levelUp()
    checkEvolution()
    upgradeStat(statName)
    shoot(targetX, targetY)
    saveProgress()
    loadProgress()
}
```
- Уровень, опыт, навыки
- Система прокачки характеристик
- Сохранение в LocalStorage

### 👾 Enemy (extends Creature)
```javascript
class Enemy extends Creature {
    // Враги с ИИ
    updateAI(player, allEnemies)
    shootAtTarget(target)
    draw(ctx)
}
```
- 5 типов врагов (normal, mutant, demon, robot, boss)
- ИИ поведение (поиск целей, уклонение)
- Разные статистики

### 🔫 Projectile
```javascript
class Projectile {
    // Снаряды от всех источников
    update()
    draw(ctx)
}
```
- Физика полёта
- Визуальный след
- Столкновения

### ✨ Particle
```javascript
class Particle {
    // Визуальные эффекты
    update()
    draw(ctx)
}
```
- Частицы взрывов, дыма, крови
- Гравитация и затухание

**Главный цикл:**
```javascript
function gameLoop() {
    // Обновление логики
    // Отрисовка графики
    // requestAnimationFrame()
}
```

**Ключевые функции:**
- `startGame()` - инициализация
- `gameLoop()` - главный цикл (60 FPS)
- `draw()` - рисование всего
- `spawnEnemies()` - создание врагов
- `updatePlayerInfo()` - обновление UI

---

## 🔧 `config.js` - Конфигурация

**Что это?**  
Все настраиваемые параметры игры (враги, оружие, классы, баланс).

**Содержит:**

### GAME_BALANCE
```javascript
// Опыт, враги, босс, регенерация
experience, enemies, boss, regeneration
```

### ENEMY_TYPES
```javascript
// Все типы врагов (5 типов по умолчанию)
normal, mutant, demon, robot, boss
```

### WEAPONS
```javascript
// Все типы оружия (7 типов по умолчанию)
laserRifle, bolter, plasmaCannon, meltagun, rocketLauncher, flamethrower, energyBlade
```

### CHARACTER_CLASSES
```javascript
// Дерево эволюции (9 классов)
progression: [Новобранец, Штурмовик, ..., Полубожественный воин]
```

### BIOMES
```javascript
// Биомы карты (6 биомов)
Город, Пустоши, Военная база, Промышленность, Заражение, Центр
```

### GRAPHICS, SOUNDS, ACHIEVEMENTS
```javascript
// Визуальные параметры, звуки, достижения
```

**Как использовать:**
- Добавить нового врага в `ENEMY_TYPES`
- Добавить новое оружие в `WEAPONS`
- Изменить параметры в `GAME_BALANCE`
- Добавить класс в `CHARACTER_CLASSES.progression`

---

## 📖 `README.md` - Полная документация

**Что это?**  
Полное руководство для игроков.

**Содержит:**
- Быстрый старт
- Управление
- Игровой процесс
- Дерево эволюции
- Система прокачки
- Описание врагов
- Режимы игры
- Интерфейс
- Советы для новичков
- Техническую информацию
- Планы развития

**Для кого:** Игроки и разработчики

---

## 🛠️ `EXTENDING.md` - Гайд расширения

**Что это?**  
Подробное руководство по добавлению новых элементов.

**Содержит:**
- Как добавлять врагов
- Как добавлять оружие
- Как добавлять классы
- Как добавлять биомы
- Как добавлять достижения
- Формулы баланса
- Чеклисты
- Советы по дизайну

**Для кого:** Разработчики, модмейкеры

---

## 📋 Этот файл - Сводка структуры

**Содержит:**
- Описание всех файлов
- Краткую справку по каждому
- Примеры кода
- Как начать работу

---

## 🚀 БЫСТРЫЙ СТАРТ

### Для игроков:
1. Откройте `index.html` в браузере
2. Нажмите "Начать игру"
3. Выберите режим
4. Наслаждайтесь!

### Для разработчиков:
1. Откройте `config.js` для добавления элементов
2. Откройте `game.js` для изменения логики
3. Читайте `EXTENDING.md` для инструкций
4. Тестируйте в браузере (F12 для консоли)

### Для модмейкеров:
1. **Добавить врага:** `config.js` → `ENEMY_TYPES`
2. **Добавить оружие:** `config.js` → `WEAPONS`
3. **Добавить класс:** `config.js` → `CHARACTER_CLASSES`
4. **Обновить баланс:** `config.js` → `GAME_BALANCE`

---

## 📊 РАЗМЕРЫ ФАЙЛОВ

| Файл | Размер | Строк кода |
|---|---|---|
| `index.html` | ~15 KB | ~400 |
| `styles.css` | ~20 KB | ~700 |
| `game.js` | ~85 KB | ~2500 |
| `config.js` | ~25 KB | ~800 |
| `README.md` | ~30 KB | ~1000 |
| `EXTENDING.md` | ~40 KB | ~1200 |
| **ВСЕГО** | **~215 KB** | **~6600** |

---

## 🎯 КАРТА ФУНКЦИОНАЛЬНОСТИ

### Основная игра (game.js)
```
gameLoop()
├── updateGame()
│   ├── updatePlayer()
│   ├── updateEnemies()
│   ├── updateProjectiles()
│   └── updateParticles()
└── draw()
    ├── drawMap()
    ├── drawEntities()
    └── drawUI()
```

### Система прокачки (game.js)
```
Player.levelUp()
├── addExperience()
├── checkEvolution()
└── upgradeStat()
```

### ИИ врагов (game.js)
```
Enemy.updateAI()
├── findTarget()
├── moveToTarget()
├── shootAtTarget()
└── evadeProjectiles()
```

### Сохранение (game.js)
```
Player.saveProgress()    // Каждые 30 сек
└── localStorage.setItem()

Player.loadProgress()    // При старте
└── localStorage.getItem()
```

---

## 🔐 ВАЖНЫЕ ПЕРЕМЕННЫЕ

### Глобальные переменные (game.js)
```javascript
let canvas, ctx;           // Canvas и контекст
let player;                // Объект игрока
let enemies = [];          // Массив врагов
let projectiles = [];      // Массив снарядов
let particles = [];        // Массив частиц
let camera;                // Позиция камеры
let gameRunning;           // Статус игры
let gameMode;              // Текущий режим
let currentWave;           // Волна в выживании
```

### Важные константы (config.js)
```javascript
CONFIG.mapWidth/Height     // Размер карты
CONFIG.maxEnemies          // Макс врагов
CONFIG.bossSpawnTime       // Время босса
GAME_BALANCE.*             // Параметры баланса
ENEMY_TYPES.*              // Все враги
WEAPONS.*                  // Все оружие
CHARACTER_CLASSES.*        // Все классы
```

---

## 🎮 УПРАВЛЕНИЕ В КОДЕ

### Обработчики ввода (game.js)
```javascript
setupInputHandlers()
├── keydown / keyup        // Клавиатура
├── mousemove              // Направление мыши
└── click                  // Стрельба
```

### Объекты управления (game.js)
```javascript
keys = {
    w: false,
    a: false,
    s: false,
    d: false,
    shift: false
}
```

---

## 💾 ЛОКАЛЬНОЕ СОХРАНЕНИЕ

**Ключ:** `darkWarriorProgress`  
**Тип:** JSON  
**Содержит:**
- level
- experience
- kills
- currentClass
- stats (все улучшения)

**Как посмотреть:**
1. F12 → Application/Storage → LocalStorage
2. Найти URL → `darkWarriorProgress`

---

## 🐛 ОТЛАДКА

### В консоли браузера:
```javascript
console.log(player);          // Информация об игроке
console.log(enemies);         // Все враги
console.log(projectiles);     // Все снаряды
console.log(CONFIG);          // Конфигурация
console.log(GAME_BALANCE);    // Параметры баланса
```

### Очистить сохранения:
```javascript
localStorage.removeItem('darkWarriorProgress');
location.reload();
```

---

## 📱 ПОДДЕРЖИВАЕМЫЕ БРАУЗЕРЫ

| Браузер | Версия | Статус |
|---|---|---|
| Chrome | 60+ | ✅ Полная поддержка |
| Firefox | 55+ | ✅ Полная поддержка |
| Safari | 11+ | ✅ Полная поддержка |
| Edge | 79+ | ✅ Полная поддержка |
| IE | Все | ❌ Не поддерживается |

---

## 🎨 ЦВЕТОВАЯ ПАЛИТРА

```
#0a0a0a  - Основной фон (очень тёмный)
#1a1a1a  - Вторичный фон (тёмный)
#333333  - Текст тёмный
#cccccc  - Текст светлый
#ffffff  - Текст белый

#8b0000  - Тёмно-красный (акцент)
#ff0000  - Красный (враги)
#ff4444  - Светло-красный
#00ff00  - Неоновый зелёный (игрок)
#ffd700  - Золотой (награды)
#00ffcc  - Бирюзовый (опыт)
#ff00ff  - Пурпурный (эффекты)
```

---

## ⚙️ ПРОИЗВОДИТЕЛЬНОСТЬ

### Оптимизации
- ✅ requestAnimationFrame для плавной анимации
- ✅ Объектные пулы для частиц
- ✅ Видимость объектов (culling)
- ✅ Локальное хранилище вместо сервера

### Поддерживаемые объекты
- 👁️ 100+ врагов одновременно
- 💥 500+ частиц одновременно
- 🔫 200+ снарядов одновременно

### FPS
- Target: 60 FPS
- Min: 30 FPS (при макс нагрузке)

---

## 📝 ЛИЦЕНЗИЯ И АВТОРСТВО

**Тип:** Open Source (Свободное использование)  
**Ограничения:** 
- Не используются защищённые авторским правом материалы
- Вдохновлено жанром и сеттингом, но оригинально

---

## 🚀 СЛЕДУЮЩИЕ ШАГИ

### Для игроков:
1. Прочитайте `README.md`
2. Начните игру
3. Прокачивайте персонажа
4. Попробуйте разные режимы

### Для разработчиков:
1. Прочитайте этот файл
2. Изучите `game.js`
3. Откройте `config.js`
4. Читайте `EXTENDING.md` для добавления нового

### Для модмейкеров:
1. Откройте `config.js`
2. Скопируйте шаблон врага/оружия
3. Измените параметры
4. Тестируйте в браузере

---

## 📞 ПОДДЕРЖКА

**Вопросы по игре?** → Читайте `README.md`  
**Хотите добавить новое?** → Читайте `EXTENDING.md`  
**Помощь по коду?** → Смотрите комментарии в `game.js`  

---

**Спасибо за интерес к Dark Warrior Arena!** ⚔️✨

Версия: 1.0.0  
Дата: Июнь 2026  
Разработчик: Dark Studio
